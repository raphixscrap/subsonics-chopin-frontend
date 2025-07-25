import { socket } from '@/socket';

export function IORequest(event, callback, data) {
    console.log(`IORequest: Emitting event ${event} with data:`, data);
    socket.emit(event, data);
    if (callback && typeof callback === 'function') {
        socket.once(event, (response) => {
            console.log(`IORequest: Received response for event ${event}:`, response);
            callback(response);
        });
    }
}

export function IOListener(event, callback) {
    console.log(`IOListener: Listen for event ${event}`);
    socket.on(event, (data) => {
        if (callback && typeof callback === 'function') {
            console.log(`IOListener: Received data for event ${event}:`, data);
            callback(data);
        }
    });
}