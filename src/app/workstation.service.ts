import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Socket } from 'ngx-socket-io';

@Injectable({
  providedIn: 'any',
})
export class WorkstationService {
  socketSendRecieve!: Socket;
  // socketRecieve!: Socket;

  constructor(private http: HttpClient) {}

  connectSocket() {
    let userId = localStorage.getItem('userId');
    let token = JSON.parse(localStorage.getItem('token') as string);
    // this.socketSendRecieve = new Socket({
    //   url: environment.socketUrl + `?room=${userId}`,
    //   options: {},
    // });
    this.socketSendRecieve = new Socket({
      url: 'ws://172.31.252.143:30065',
      options: {
        transports: ['websocket'],
        query: {
          token:
            'K1cePse4X/hlBKK3Up1GBCYDTkY62c9BjiVm3a2JxMH1AG8mYFlnCLuqS0ptcL6deUgeNJ3EWdrQOaC/d9YxMSHV5hG4IuIp+tuOfk+l83RkjG4QLB3th/SS0FTMcUzo7Bs80Fk4TjUD7BBAh8/GTgPaTthMDSg3NglhaLkflXLHHHmYl4J2zMm8T22F4gbbvIF91mUML8YSRonk7bS0fwOQ+1H5AluzYV34QGuzjZukNnu7rCGXq6xWGbbFCKu9XsWjF5maHPEEii5Iq7mLabmfNM/jPJcVxLX372KqQ34IjMSSrrrK17utyftVuB2OL4MmnxmByh68oeAN5Swv497Bbu42pEfSOJzU7N8vckvj8ANeSKNtOjxIGiNUeMBrcVPllqmp2y8N1UOyPb5y5FT8xiblC4GlDHyFpvGHbfiakC4V49d6bztcLd8yI3chC8MLX5xBvkrGh3mAqrNqXdvM0jeZ2vW23+uxFK+TiaiIeArOrCZmvLJidHsQqrE+PvRGXvd1kHok3iee5em7TGb5PIvkEfUNya+nma2Xb6xyISSr3QUkP2PDxePSTni4eXkl8JNM7vpPdowFXP8acNbNMRbQ16gP7Phl39QencSxx6V0wxvRf8kzXV/lZ1Jf+t12SUyKwz7IO/WZLW/q+V7g6/IkwUmhGjEZnO7tol1QWpwraUYAyrZDn356ITdBEd7VIBYuEvSxzUKcIufdUoUKx8fR/iGgcAAMjmW70zjPWTy4hnSOskWaoaNd2GrDqGvB0FbxbKKDn1wB8KkK45aC0Zb/W4DU6heM+/x+JNdecdkLFBA48luVSuch5fijIUuFP9SyEVS6AlggfI6353+vczWDyFXePvxB9GP5a3oAqyaum9pmnFdzCQTLFLwuoYJCUGMiN0h2H87OgAjkhsWOe5Ou9ghK5yX2D1ATfbgW02TgU3Fsz0V+2k8CLO7A2MNgcI4koeCYrZOgsYlI/fYrgnuuhZNjGPMsstlpd8klvoAJSIGQQIGZsTf4dIPv6dq77jC2KumdLvxECG77xDVVxYE/5IeAa0RBDVzI4ahBJSX8pCaAEVi1F9yW88KTqQ28m9jgg1slnKcQvP5I7VC7P0p0SAlfcPh+cpgzZqZ7400gYMJ0CIoXMoOCw/PPM31N1OnX5Y4reCpV/gIow67nKSZaJB/Bv94Voi8vTCSdSQIpnNgD4AYgXEYXDY/3q7IuiGPwiB6BLaDt77IPJ3ilLeooXq3MXkJ2ZxbzHN4ErZ3HDY+q1EzAW7UMC9Vgu81rMK3UWn5x5D4SFVPFBvXS2wHhMccVwugi3Gmz3dEDrFdFDt66DPbMG9GEybqpu2Oq5H/cZ6vaDjvMDJP0eEtgV0Bw0BRUl4LFtay19W5dPKz1URw/R+uGeUda43zuMG8727J97NqhWAzLNNc41rKiLg34/QpEs324EBqGLBf4AaDVZo47G3oAlUERbid7V0Vhttg6/4u676CzsPerPg==', // Send token in query params
          room: '3603', // Send additional params if needed
        },
      },
    });
    // this.socketRecieve = new Socket({
    //   url: environment.socketUrl + `?room=${userId}`,
    //   options: {},
    // });
  }

  getDataFromSocket(): Observable<any> {
    return this.socketSendRecieve.fromEvent<any>('get_message');
  }

  sendDatatoSocket(data: any): void {
    this.socketSendRecieve.emit(
      'send_message',
      JSON.parse(JSON.stringify(data))
    );
  }

  getDataFromEventSocket(): Observable<any> {
    return this.socketSendRecieve.fromEvent<any>('get_event_message');
  }

  disconnectSocket(): void {
    // this.socketRecieve.disconnect();
    this.socketSendRecieve.disconnect();
  }
}
