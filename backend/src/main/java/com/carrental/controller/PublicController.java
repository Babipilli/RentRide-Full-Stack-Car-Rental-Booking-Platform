package com.carrental.controller;

import com.carrental.dto.ApiResponse;
import com.carrental.dto.CompanyDto;
import com.carrental.dto.VariantDto;
import com.carrental.service.CompanyService;
import com.carrental.service.VariantService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
@Tag(name = "Public Module", description = "Public APIs accessible without authentication (Home Page & Variant Details)")
public class PublicController {

    private final CompanyService companyService;
    private final VariantService variantService;

    @GetMapping("/companies")
    @Operation(summary = "Get All Companies", description = "Fetches list of all companies for public viewing")
    public ResponseEntity<ApiResponse<List<CompanyDto>>> getAllCompanies() {
        return ResponseEntity.ok(ApiResponse.success("Companies retrieved", companyService.getAllCompanies()));
    }

    @GetMapping("/variants")
    @Operation(summary = "Get All Variants", description = "Fetches all car variants with optional company name search filter")
    public ResponseEntity<ApiResponse<List<VariantDto>>> getAllVariants(
            @RequestParam(required = false) String companyName) {
        List<VariantDto> variants = variantService.searchVariantsByCompany(companyName);
        return ResponseEntity.ok(ApiResponse.success("Variants retrieved", variants));
    }

    @GetMapping("/variants/{id}")
    @Operation(summary = "Get Variant Details by ID", description = "Fetches complete variant specs and daily rent details")
    public ResponseEntity<ApiResponse<VariantDto>> getVariantById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Variant details retrieved", variantService.getVariantById(id)));
    }
}
