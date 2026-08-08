package com.carrental.config;

import com.carrental.constant.Role;
import com.carrental.entity.Admin;
import com.carrental.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DefaultAdminInitializer implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DefaultAdminInitializer.class);

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        String defaultAdminEmail = "admin@gmail.com";
        
        if (!adminRepository.existsByEmail(defaultAdminEmail)) {
            Admin admin = Admin.builder()
                    .name("Demo Admin")
                    .email(defaultAdminEmail)
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ROLE_ADMIN)
                    .build();

            adminRepository.save(admin);
            logger.info("==========================================================");
            logger.info("DEFAULT ADMIN INITIALIZED SUCCESSFULY!");
            logger.info("Name: Demo Admin");
            logger.info("Email: admin@gmail.com");
            logger.info("Password: admin123 (Encrypted via BCrypt)");
            logger.info("==========================================================");
        } else {
            logger.info("Default Admin 'admin@gmail.com' already exists.");
        }
    }
}
