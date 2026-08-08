package com.carrental.service.impl;

import com.carrental.dto.VariantDto;
import com.carrental.entity.Company;
import com.carrental.entity.Variant;
import com.carrental.exception.ResourceNotFoundException;
import com.carrental.repository.CompanyRepository;
import com.carrental.repository.VariantRepository;
import com.carrental.service.FileStorageService;
import com.carrental.service.VariantService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VariantServiceImpl implements VariantService {

    private final VariantRepository variantRepository;
    private final CompanyRepository companyRepository;
    private final FileStorageService fileStorageService;

    @Override
    public VariantDto createVariant(VariantDto variantDto, MultipartFile imageFile) {
        Company company = companyRepository.findById(variantDto.getCompanyId())
                .orElseThrow(() -> new ResourceNotFoundException("Company not found with ID: " + variantDto.getCompanyId()));

        String imagePath = null;
        if (imageFile != null && !imageFile.isEmpty()) {
            imagePath = fileStorageService.storeFile(imageFile, "variants");
        } else if (variantDto.getImage() != null) {
            imagePath = variantDto.getImage();
        }

        Variant variant = Variant.builder()
                .company(company)
                .variantName(variantDto.getVariantName())
                .description(variantDto.getDescription())
                .image(imagePath)
                .modelNumber(variantDto.getModelNumber())
                .modelYear(variantDto.getModelYear())
                .fuelType(variantDto.getFuelType())
                .ac(variantDto.getAc())
                .seatingCapacity(variantDto.getSeatingCapacity())
                .rentPerDay(variantDto.getRentPerDay())
                .build();

        Variant saved = variantRepository.save(variant);
        return mapToDto(saved);
    }

    @Override
    public VariantDto updateVariant(Long id, VariantDto variantDto, MultipartFile imageFile) {
        Variant variant = variantRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Variant not found with ID: " + id));

        Company company = companyRepository.findById(variantDto.getCompanyId())
                .orElseThrow(() -> new ResourceNotFoundException("Company not found with ID: " + variantDto.getCompanyId()));

        if (imageFile != null && !imageFile.isEmpty()) {
            String imagePath = fileStorageService.storeFile(imageFile, "variants");
            variant.setImage(imagePath);
        } else if (variantDto.getImage() != null) {
            variant.setImage(variantDto.getImage());
        }

        variant.setCompany(company);
        variant.setVariantName(variantDto.getVariantName());
        variant.setDescription(variantDto.getDescription());
        variant.setModelNumber(variantDto.getModelNumber());
        variant.setModelYear(variantDto.getModelYear());
        variant.setFuelType(variantDto.getFuelType());
        variant.setAc(variantDto.getAc());
        variant.setSeatingCapacity(variantDto.getSeatingCapacity());
        variant.setRentPerDay(variantDto.getRentPerDay());

        Variant saved = variantRepository.save(variant);
        return mapToDto(saved);
    }

    @Override
    public void deleteVariant(Long id) {
        Variant variant = variantRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Variant not found with ID: " + id));
        variantRepository.delete(variant);
    }

    @Override
    public VariantDto getVariantById(Long id) {
        Variant variant = variantRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Variant not found with ID: " + id));
        return mapToDto(variant);
    }

    @Override
    public List<VariantDto> getAllVariants() {
        return variantRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<VariantDto> getVariantsByCompany(Long companyId) {
        return variantRepository.findByCompanyId(companyId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<VariantDto> searchVariantsByCompany(String companyName) {
        if (companyName == null || companyName.trim().isEmpty()) {
            return getAllVariants();
        }
        return variantRepository.findByCompanyCompanyNameContainingIgnoreCase(companyName).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private VariantDto mapToDto(Variant variant) {
        return VariantDto.builder()
                .id(variant.getId())
                .companyId(variant.getCompany().getId())
                .companyName(variant.getCompany().getCompanyName())
                .variantName(variant.getVariantName())
                .description(variant.getDescription())
                .image(variant.getImage())
                .modelNumber(variant.getModelNumber())
                .modelYear(variant.getModelYear())
                .fuelType(variant.getFuelType())
                .ac(variant.getAc())
                .seatingCapacity(variant.getSeatingCapacity())
                .rentPerDay(variant.getRentPerDay())
                .createdAt(variant.getCreatedAt())
                .build();
    }
}
