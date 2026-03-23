package com.company.app.service;

import com.company.app.model.Employee;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class EmployeeService {

    public List<Employee> getEmployees() {

        return Arrays.asList(
                new Employee(1,"Rahul","IT"),
                new Employee(2,"Anita","HR"),
                new Employee(3,"Karan","Finance")
        );
    }

}
