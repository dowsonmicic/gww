package com.gww.website;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.HashMap;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;

/** 常见问题接口回归：独立 H2 数据库，不连接实际 MySQL。 */
@SpringBootTest(properties =
    "spring.datasource.url=jdbc:h2:mem:faq-content;MODE=MySQL;DB_CLOSE_DELAY=-1")
@AutoConfigureMockMvc
@ActiveProfiles("test")
class FaqContentTest {
  private static final String ADMIN = "/api/admin/content/faq";
  private static final String PUBLIC = "/api/public/content/faq";
  @Autowired MockMvc mvc;
  @Autowired ObjectMapper json;
  @Autowired org.springframework.jdbc.core.JdbcTemplate jdbc;

  @Test
  void crudAndPublicationInvalidateThePublicCache() throws Exception {
    var body = body();
    body.put("status", "DRAFT");
    String id = id(save(null, body).andExpect(status().isOk())
        .andExpect(jsonPath("$.data.name").value("可以申请样品吗？"))
        .andExpect(jsonPath("$.data.nameEn").value(""))
        .andExpect(jsonPath("$.data.description").value("请联系我们申请样品。")));
    mvc.perform(get(PUBLIC + "/" + id)).andExpect(status().isNotFound());
    mvc.perform(get(PUBLIC)).andExpect(status().isOk()); // 预热公开缓存。
    mvc.perform(get(ADMIN).with(user("admin").roles("ADMIN")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.data[?(@.id == '" + id + "')].name").isNotEmpty());

    body.put("status", "PUBLISHED");
    body.put("nameEn", "Can I request samples?");
    body.put("descriptionEn", "Contact us for samples.");
    save(id, body).andExpect(status().isOk());
    mvc.perform(get(PUBLIC))
        .andExpect(jsonPath("$.data[?(@.id == '" + id + "')].nameEn").isNotEmpty());
    mvc.perform(get(PUBLIC + "/" + id))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.data.descriptionEn").value("Contact us for samples."));

    body.put("description", "请说明材料型号及用途。");
    save(id, body).andExpect(status().isOk());
    mvc.perform(get(PUBLIC))
        .andExpect(jsonPath("$.data[?(@.id == '" + id + "')].description")
            .value(org.hamcrest.Matchers.hasItem("请说明材料型号及用途。")));
    body.put("status", "ARCHIVED");
    save(id, body).andExpect(status().isOk());
    mvc.perform(get(PUBLIC))
        .andExpect(jsonPath("$.data[?(@.id == '" + id + "')]").isEmpty());
    body.put("status", "PUBLISHED");
    save(id, body).andExpect(status().isOk());
    mvc.perform(get(PUBLIC))
        .andExpect(jsonPath("$.data[?(@.id == '" + id + "')]").isNotEmpty());
    mvc.perform(delete(ADMIN + "/" + id).with(csrf()).with(user("admin").roles("ADMIN")))
        .andExpect(status().isOk());
    mvc.perform(get(PUBLIC))
        .andExpect(jsonPath("$.data[?(@.id == '" + id + "')]").isEmpty());
    mvc.perform(delete(ADMIN + "/" + id).with(csrf()).with(user("admin").roles("ADMIN")))
        .andExpect(status().isNotFound());
    save(id, body).andExpect(status().isNotFound());
  }

  @Test
  void publishedListIsNotTruncatedAtOneHundred() throws Exception {
    try {
      for (int i = 0; i < 101; i++)
        jdbc.update("INSERT INTO content_record"
            + "(id,kind,name,name_en,category,brand,status,description,description_en)"
            + " VALUES(?, 'faq', '上限测试', '', '', '', 'PUBLISHED', '回答', '')",
            "faq-limit-" + i);
      // 正常保存触发缓存清理，确保读到本测试插入的数据。
      String extra = id(save(null, body()).andExpect(status().isOk()));
      mvc.perform(get(PUBLIC))
          .andExpect(status().isOk())
          .andExpect(jsonPath("$.data[?(@.name == '上限测试')]",
              org.hamcrest.Matchers.hasSize(101)));
      mvc.perform(delete(ADMIN + "/" + extra).with(csrf()).with(user("admin").roles("ADMIN")))
          .andExpect(status().isOk());
    } finally {
      jdbc.update("DELETE FROM content_record WHERE id LIKE 'faq-limit-%'");
    }
  }

  @Test
  void questionAnswerLengthsAndStatusAreValidated() throws Exception {
    var body = body();
    body.put("name", " ");
    save(null, body).andExpect(status().isBadRequest());
    body.put("name", "a".repeat(121));
    save(null, body).andExpect(status().isBadRequest());
    body.put("name", "问题");
    body.put("description", " \n");
    save(null, body).andExpect(status().isBadRequest());
    body.remove("description");
    save(null, body).andExpect(status().isBadRequest());
    body.put("description", "a".repeat(20001));
    save(null, body).andExpect(status().isBadRequest());
    body.put("description", "回答");
    body.put("status", "INVALID");
    save(null, body).andExpect(status().isBadRequest());
  }

  @Test
  void adminAndCsrfAreRequiredForMutations() throws Exception {
    mvc.perform(get(ADMIN)).andExpect(status().isUnauthorized());
    mvc.perform(get(ADMIN).with(user("guest").roles("USER")))
        .andExpect(status().isForbidden());
    for (var request : java.util.List.of(post(ADMIN), put(ADMIN + "/missing"),
        delete(ADMIN + "/missing"))) {
      mvc.perform(request.with(user("admin").roles("ADMIN"))
          .contentType(MediaType.APPLICATION_JSON).content(json.writeValueAsString(body())))
          .andExpect(status().isForbidden());
    }
    mvc.perform(post(ADMIN).with(csrf()).with(user("guest").roles("USER"))
        .contentType(MediaType.APPLICATION_JSON).content(json.writeValueAsString(body())))
        .andExpect(status().isForbidden());
  }

  private Map<String, Object> body() {
    var result = new HashMap<String, Object>();
    result.put("name", "可以申请样品吗？");
    result.put("description", "请联系我们申请样品。");
    result.put("status", "PUBLISHED");
    return result;
  }

  private ResultActions save(String id, Map<String, Object> body) throws Exception {
    return mvc.perform((id == null ? post(ADMIN) : put(ADMIN + "/" + id))
        .with(csrf()).with(user("admin").roles("ADMIN"))
        .contentType(MediaType.APPLICATION_JSON).content(json.writeValueAsString(body)));
  }

  private String id(ResultActions result) throws Exception {
    return json.readTree(result.andReturn().getResponse().getContentAsString())
        .path("data").path("id").asText();
  }
}
