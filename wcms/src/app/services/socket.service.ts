import { Injectable } from '@angular/core';
import { io,Socket } from 'socket.io-client';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.prod';


@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket;
  baseUrl:string = '';
  constructor() {
    this.baseUrl = environment.hostUrl;
    this.socket = io(this.baseUrl);
   }

   emitMoveMenuUp(menuId: number) {
    this.socket.emit('moveMenuUp', { menuid: menuId });
  }

  emitMoveMenuDown(menuId: number) {
    this.socket.emit('moveMenuDown', { menuid: menuId });
  }

  emitMoveComponentUp(componentId: number) {
    return new Observable((observer) => {
      this.socket.on('componentUp', (data) => {
        observer.next(data);
      });
      return () => {
        this.socket.off('componentUp');
      };
    });
    // this.socket.emit('componentMenuUp', { component_id: componentId });
  }

  emitMoveComponentDown(componentId: number) {
    return new Observable((observer) => {
      this.socket.on('componentDown', (data) => {
        observer.next(data);
      });
      return () => {
        this.socket.off('componentDown');
      };
    });
    // this.socket.emit('componentmoveMenuDown', { component_id: componentId });
  }

  onMenuMovedUp(): Observable<any> {
    return new Observable((observer) => {
      this.socket.on('menuMovedUp', (data) => {
        observer.next(data);
      });
      return () => {
        this.socket.off('menuMovedUp');
      };
    });
  }

  onMenuMovedDown(): Observable<any> {
    return new Observable((observer) => {
      this.socket.on('menuMovedDown', (data) => {
        observer.next(data);
      });
      return () => {
        this.socket.off('menuMovedDown');
      };
    });
  }

  emitUpdateComponentRanks(componentId: number, itemId: number) {
    this.socket.emit('updateComponentRanks', {
      component_id: componentId,
      item_id: itemId,
    });
  }


  
}
