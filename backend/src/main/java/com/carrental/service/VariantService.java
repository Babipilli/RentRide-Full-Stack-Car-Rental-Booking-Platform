package com.carrental.service;

import com.carrental.dto.VariantDto;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface VariantService {
    VariantDto createVariant(VariantDto variantDto, MultipartFile imageFile);
    VariantDto updateVariant(Long id, VariantDto variantDto, MultipartFile imageFile);
    void deleteVariant(Long id);
    VariantDto getVariantById(Long id);
    List<VariantDto> getAllVariants();
    List<VariantDto> getVariantsByCompany(Long companyId);
    List<VariantDto> searchVariantsByCompany(String companyName);
}
