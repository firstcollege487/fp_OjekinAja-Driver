import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Order {
  id?: string;
  userId: string;
  service: string;
  destination: string;
  status: string;
  date?: Date;
  amount?: number;
}

export interface Driver {
  id?: string;
  name: string;
  rating: number;
  vehicle: string;
  phone?: string;
  userId: string;
}

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  private ordersSubject = new BehaviorSubject<Order[]>([]);
  private driversSubject = new BehaviorSubject<Driver[]>([]);

  orders$ = this.ordersSubject.asObservable();
  drivers$ = this.driversSubject.asObservable();

  constructor() {
    this.initializeData();
  }

  // Initialize sample data
  private initializeData() {
    const sampleDrivers: Driver[] = [
      {
        id: '1',
        name: 'Budi',
        rating: 4.8,
        vehicle: 'Toyota Avanza',
        phone: '08111111111',
        userId: '1'
      },
      {
        id: '2',
        name: 'Ahmad',
        rating: 4.5,
        vehicle: 'Honda Jazz',
        phone: '08222222222',
        userId: '2'
      }
    ];

    this.driversSubject.next(sampleDrivers);
  }

  // Order Methods
  createOrder(order: Order): Observable<Order> {
    const orders = this.ordersSubject.getValue();
    order.id = Date.now().toString();
    order.date = new Date();
    orders.push(order);
    this.ordersSubject.next(orders);
    localStorage.setItem('orders', JSON.stringify(orders));

    return new Observable(observer => {
      observer.next(order);
      observer.complete();
    });
  }

  getUserOrders(userId: string): Observable<Order[]> {
    const orders = this.ordersSubject.getValue();
    const userOrders = orders.filter(o => o.userId === userId);

    return new Observable(observer => {
      observer.next(userOrders);
      observer.complete();
    });
  }

  updateOrderStatus(orderId: string, status: string): Observable<boolean> {
    const orders = this.ordersSubject.getValue();
    const order = orders.find(o => o.id === orderId);

    if (order) {
      order.status = status;
      this.ordersSubject.next(orders);
      localStorage.setItem('orders', JSON.stringify(orders));

      return new Observable(observer => {
        observer.next(true);
        observer.complete();
      });
    }

    return new Observable(observer => {
      observer.next(false);
      observer.complete();
    });
  }

  // Driver Methods
  getAllDrivers(): Observable<Driver[]> {
    return new Observable(observer => {
      observer.next(this.driversSubject.getValue());
      observer.complete();
    });
  }

  getDriverById(driverId: string): Observable<Driver | null> {
    const driver = this.driversSubject.getValue().find(d => d.id === driverId);

    return new Observable(observer => {
      observer.next(driver || null);
      observer.complete();
    });
  }

  updateDriver(driver: Driver): Observable<boolean> {
    const drivers = this.driversSubject.getValue();
    const index = drivers.findIndex(d => d.id === driver.id);

    if (index !== -1) {
      drivers[index] = driver;
      this.driversSubject.next(drivers);
      localStorage.setItem('drivers', JSON.stringify(drivers));

      return new Observable(observer => {
        observer.next(true);
        observer.complete();
      });
    }

    return new Observable(observer => {
      observer.next(false);
      observer.complete();
    });
  }
}