package com.carrental.service.impl;

import com.carrental.dto.CompanyDto;
import com.carrental.entity.Company;
import com.carrental.exception.BadRequestException;
import com.carrental.exception.ResourceNotFoundException;
import com.carrental.repository.CompanyRepository;
import com.carrental.service.CompanyService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CompanyServiceImpl implements CompanyService {

    private final CompanyRepository companyRepository;

    @Override
    public CompanyDto createCompany(CompanyDto companyDto) {
        if (companyRepository.existsByCompanyName(companyDto.getCompanyName())) {
            throw new BadRequestException("Company with name '" + companyDto.getCompanyName() + "' already exists!");
        }

        Company company = Company.builder()
                .companyName(companyDto.getCompanyName())
                .description(companyDto.getDescription())
                .build();

        Company saved = companyRepository.save(company);
        return mapToDto(saved);
    }

    @Override
    public CompanyDto updateCompany(Long id, CompanyDto companyDto) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found with ID: " + id));

        if (!company.getCompanyName().equalsIgnoreCase(companyDto.getCompanyName())
                && companyRepository.existsByCompanyName(companyDto.getCompanyName())) {
            throw new BadRequestException("Company name '" + companyDto.getCompanyName() + "' already exists!");
        }

        company.setCompanyName(companyDto.getCompanyName());
        company.setDescription(companyDto.getDescription());

        Company saved = companyRepository.save(company);
        return mapToDto(saved);
    }

    @Override
    public void deleteCompany(Long id) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found with ID: " + id));
        companyRepository.delete(company);
    }

    @Override
    public CompanyDto getCompanyById(Long id) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found with ID: " + id));
        return mapToDto(company);
    }

    @Override
    public List<CompanyDto> getAllCompanies() {
        return companyRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private CompanyDto mapToDto(Company company) {
        return CompanyDto.builder()
                .id(company.getId())
                .companyName(company.getCompanyName())
                .description(company.getDescription())
                .createdAt(company.getCreatedAt())
                .build();
    }
}
