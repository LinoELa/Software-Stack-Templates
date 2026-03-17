package com.awasamemo.api;

import com.awasamemo.api.config.ApiProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties(ApiProperties.class)
public class AwasamemoApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(AwasamemoApiApplication.class, args);
    }
}
