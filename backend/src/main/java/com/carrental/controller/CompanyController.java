package com.carrental.controller;

import com.carrental.dto.ApiResponse;
import com.carrental.dto.CompanyDto;
import com.carrental.service.CompanyService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/companies")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "3. Company Module", description = "Admin CRUD APIs for Car Companies/Brands")
public class CompanyController {

    private final CompanyService companyService;

    @PostMapping
    @Operation(summary = "Add Company", description = "Admin creates a new car company")
    public ResponseEntity<ApiResponse<CompanyDto>> createCompany(@Valid @RequestBody CompanyDto companyDto) {
        CompanyDto created = companyService.createCompany(companyDto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Company created successfully", created));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update Company", description = "Admin updates company details")
    public ResponseEntity<ApiResponse<CompanyDto>> updateCompany(@PathVariable Long id, @Valid @RequestBody CompanyDto companyDto) {
        CompanyDto updated = companyService.updateCompany(id, companyDto);
        return ResponseEntity.ok(ApiResponse.success("Company updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete Company", description = "Admin deletes a company")
    public ResponseEntity<ApiResponse<Void>> deleteCompany(@PathVariable Long id) {
        companyService.deleteCompany(id);
        return ResponseEntity.ok(ApiResponse.success("Company deleted successfully"));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get Company by ID", description = "Admin retrieves company details")
    public ResponseEntity<ApiResponse<CompanyDto>> getCompanyById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Company details", companyService.getCompanyById(id)));
    }

    @GetMapping
    @Operation(summary = "View All Companies", description = "Admin lists all companies")
    public ResponseEntity<ApiResponse<List<CompanyDto>>> getAllCompanies() {
        return ResponseEntity.ok(ApiResponse.success("Companies list", companyService.getAllCompanies()));
    }
}
