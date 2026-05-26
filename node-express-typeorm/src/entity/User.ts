import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from "typeorm";

@Entity("guest_hotel")
export class Week7User {
  @PrimaryGeneratedColumn({ name: "Id" })
  id: number;

  @Column({ name: "firstName" })
  firstName: string;

  @Column({ name: "lastName" })
  lastName: string;

  @Column({ name: "email", unique: true })
  email: string;

  @Column({ name: "hotelNumber" })
  hotelNumber: number;


}
