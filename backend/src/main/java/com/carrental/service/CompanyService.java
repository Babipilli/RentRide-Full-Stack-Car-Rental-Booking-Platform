package com.carrental.service;

import com.carrental.dto.CompanyDto;

import java.util.List;

public interface CompanyService {
    CompanyDto createCompany(CompanyDto companyDto);
    CompanyDto updateCompany(Long id, CompanyDto companyDto);
    void deleteCompany(Long id);
    CompanyDto getCompanyById(Long id);
    List<CompanyDto> getAllCompanies();
}
