package com.carrental.controller;

import com.carrental.dto.ApiResponse;
import com.carrental.dto.VariantDto;
import com.carrental.service.VariantService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/admin/variants")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "4. Variant Module", description = "Admin CRUD APIs for Car Variants/Models")
public class VariantController {

    private final VariantService variantService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Add Variant", description = "Admin creates a new car variant with specifications and image")
    public ResponseEntity<ApiResponse<VariantDto>> createVariant(
            @Valid @RequestPart("variant") VariantDto variantDto,
            @RequestPart(value = "image", required = false) MultipartFile imageFile) {
        VariantDto created = variantService.createVariant(variantDto, imageFile);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Variant created successfully", created));
    }

    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Update Variant", description = "Admin updates car variant specifications or image")
    public ResponseEntity<ApiResponse<VariantDto>> updateVariant(
            @PathVariable Long id,
            @Valid @RequestPart("variant") VariantDto variantDto,
            @RequestPart(value = "image", required = false) MultipartFile imageFile) {
        VariantDto updated = variantService.updateVariant(id, variantDto, imageFile);
        return ResponseEntity.ok(ApiResponse.success("Variant updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete Variant", description = "Admin deletes a car variant")
    public ResponseEntity<ApiResponse<Void>> deleteVariant(@PathVariable Long id) {
        variantService.deleteVariant(id);
        return ResponseEntity.ok(ApiResponse.success("Variant deleted successfully"));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get Variant by ID", description = "Admin retrieves variant details")
    public ResponseEntity<ApiResponse<VariantDto>> getVariantById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Variant details", variantService.getVariantById(id)));
    }

    @GetMapping
    @Operation(summary = "View All Variants", description = "Admin lists all variants")
    public ResponseEntity<ApiResponse<List<VariantDto>>> getAllVariants() {
        return ResponseEntity.ok(ApiResponse.success("Variants list", variantService.getAllVariants()));
    }
}
