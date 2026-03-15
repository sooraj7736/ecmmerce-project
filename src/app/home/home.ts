import { Component } from '@angular/core';
import { Corousel } from "../corousel/corousel";
import { Accordion } from "../accordion/accordion";
import { Product } from '../product/product';

@Component({
  selector: 'app-home',
  imports: [Corousel, Accordion,Product],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
