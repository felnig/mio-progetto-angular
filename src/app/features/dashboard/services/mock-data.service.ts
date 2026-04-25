import { Injectable } from "@angular/core";
import { GridRow } from "../models/grid.model";

@Injectable({
  providedIn: "root"
})
export class MockDataService {
  generateData(): GridRow[] {
    const data: GridRow[] = [];
    const categories = ["Finance", "Logistics", "Sales", "Admin"];
    const statuses = ["Active", "Pending", "Archived"];

    for (let i = 1; i <= 100; i++) {
      data.push({
        id: i,
        name: "User " + i,
        email: "user" + i + "@example.com",
        category: categories[i % categories.length],
        status: statuses[i % statuses.length],
        date: "2023-01-" + (i % 28 + 1).toString().padStart(2, "0"),
        amount: i * 15.5
      });
    }
    return data;
  }
}
