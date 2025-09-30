package com.dpaz.securityapi.prueba;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class PruebaController {

    @PostMapping("/prueba")
    public String welcome() {
        return "Bienvenido a la API segura";
    }

}
