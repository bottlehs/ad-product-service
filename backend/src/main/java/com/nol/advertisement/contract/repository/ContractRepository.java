package com.nol.advertisement.contract.repository;

import com.nol.advertisement.contract.entity.Contract;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface ContractRepository extends JpaRepository<Contract, Long> {
    Optional<Contract> findById(Long id);

    @Query("SELECT c FROM Contract c WHERE " +
            "(:companyId IS NULL OR c.company.id = :companyId) AND " +
            "(:statuses IS NULL OR c.status IN :statuses) AND " +
            "(:startDate IS NULL OR c.endDate >= :startDate) AND " +
            "(:endDate IS NULL OR c.startDate <= :endDate) " +
            "ORDER BY c.createdAt DESC")
    Page<Contract> findByConditions(
            @Param("companyId") Long companyId,
            @Param("statuses") List<Contract.ContractStatus> statuses,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            Pageable pageable
    );
}

