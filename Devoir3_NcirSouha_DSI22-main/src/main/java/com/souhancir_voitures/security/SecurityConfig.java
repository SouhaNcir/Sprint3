package com.souhancir_voitures.security;

import java.util.Collections;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;

import jakarta.servlet.http.HttpServletRequest;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

	@Bean
	public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
		http.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
				.csrf(csrf -> csrf.disable())

				.cors(cors -> cors.configurationSource(new CorsConfigurationSource() {
					@Override
					public CorsConfiguration getCorsConfiguration(HttpServletRequest request) {
						CorsConfiguration cors = new CorsConfiguration();
						cors.setAllowedOrigins(Collections.singletonList("http://localhost:4200"));
						cors.setAllowedMethods(Collections.singletonList("*"));
						cors.setAllowedHeaders(Collections.singletonList("*"));
						cors.setExposedHeaders(Collections.singletonList("Authorization"));

						return cors;
					}
				}))

				.authorizeHttpRequests(requests -> requests
					    .requestMatchers("/voitures/api/all/**").hasAnyRole("ADMIN","USER")
					    .requestMatchers(HttpMethod.GET, "/voitures/api/getbyid/**").hasAnyRole("ADMIN","USER")
					    .requestMatchers(HttpMethod.POST, "/voitures/api/addvoit/**").hasRole("ADMIN")
					    .requestMatchers(HttpMethod.PUT, "/voitures/api/updatevoit/**").hasRole("ADMIN")
					    .requestMatchers(HttpMethod.DELETE, "/voitures/api/delvoit/**").hasRole("ADMIN")
					    .anyRequest().permitAll()
					)
				

				.addFilterBefore(new JWTAuthorizationFilter(), UsernamePasswordAuthenticationFilter.class);

		return http.build();
	}
}
