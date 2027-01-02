package com.learning.taskflow.controller;

import com.learning.taskflow.dto.dashboard.DashboardResponse;
import com.learning.taskflow.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService dashboardService;

    public DashboardController(
            DashboardService dashboardService
    ){
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public ResponseEntity<DashboardResponse> getDashboardStats(
            @AuthenticationPrincipal Jwt jwt
            ){
        Long ownerId = Long.valueOf(jwt.getSubject());
        return ResponseEntity.ok(
                dashboardService.getDashboardStatus(ownerId)
        );
    }
}