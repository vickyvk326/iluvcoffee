import { Injectable, NotFoundException } from '@nestjs/common';
import { Coffee } from './entities/coffees.entities';
import { UpdateCoffeeDto } from './dto/update-coffee.dto/update-coffee.dto';
import { CreateCoffeeDto } from './dto/create-coffee.dto/create-coffee.dto';

@Injectable()
export class CoffeesService {
  private coffees: Coffee[] = [
    {
      id: 1,
      name: 'Shipwreck Roast',
      brand: 'Buddy brew',
      flavors: ['chocolate', 'vanilla'],
    },
  ];

  findAll() {
    return this.coffees;
  }

  findOne(id: string) {
    const coffee = this.coffees.find((x) => x.id === +id);
    if (!coffee) throw new NotFoundException(`Coffee #${id} not found!`);
    return coffee;
  }

  create(createCoffeDto: CreateCoffeeDto) {
    this.coffees.push({ ...createCoffeDto, id: this.coffees.length });
    return createCoffeDto;
  }

  update(id: string, updateCoffeDto: UpdateCoffeeDto) {
    const coffeeIndex = this.coffees.findIndex((x) => x.id === +id);
    if (coffeeIndex >= 0) {
      //
    }
  }

  remove(id: string) {
    this.coffees = this.coffees.filter((x) => x.id !== +id);
  }
}
