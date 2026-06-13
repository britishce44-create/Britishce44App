export interface Course {
  id: string;
  title: string;
  category: "Development" | "Design" | "Security" | "Database" | "E-Commerce" | "Languages";
  description: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  lessons: number;
}

export interface Service {
  id: string;
  name: string;
  price: string;
  deliveryTime: string;
  description: string;
  features: string[];
}

export interface TableField {
  name: string;
  type: "INT" | "VARCHAR" | "TEXT" | "DECIMAL" | "TIMESTAMP" | "BOOLEAN";
  lengthOrValues: string;
  isPrimaryKey: boolean;
  isAutoIncrement: boolean;
  isNullable: boolean;
}

export interface DatabaseSchema {
  id: string;
  tableName: string;
  fields: TableField[];
}

export interface ConversionProject {
  id: string;
  name: string;
  targetFolder: string;
  schemas: DatabaseSchema[];
}
