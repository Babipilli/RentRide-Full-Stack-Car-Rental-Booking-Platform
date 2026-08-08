package com.carrental.security;

import com.carrental.entity.Admin;
import com.carrental.entity.Customer;
import com.carrental.repository.AdminRepository;
import com.carrental.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final AdminRepository adminRepository;
    private final CustomerRepository customerRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        // First check in Admin table
        Optional<Admin> adminOptional = adminRepository.findByEmail(email);
        if (adminOptional.isPresent()) {
            Admin admin = adminOptional.get();
            return new CustomUserDetails(admin.getId(), admin.getEmail(), admin.getPassword(), admin.getRole());
        }

        // Second check in Customer table
        Optional<Customer> customerOptional = customerRepository.findByEmail(email);
        if (customerOptional.isPresent()) {
            Customer customer = customerOptional.get();
            return new CustomUserDetails(customer.getId(), customer.getEmail(), customer.getPassword(), customer.getRole());
        }

        throw new UsernameNotFoundException("User not found with email: " + email);
    }
}
