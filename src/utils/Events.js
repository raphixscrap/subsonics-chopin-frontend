const Events = new Map()

export default {
    on(eventName, fn) {
        if(!Events.has(eventName)) {
            Events.set(eventName, [])
        }

        Events.get(eventName).push(fn)
    },

    off(eventName, fn) {
        if(Events.has(eventName)) {
            const listeners = Events.get(eventName)
            const index = listeners.indexOf(fn)
            if(index !== -1) {
                listeners.splice(index, 1)
            }
        }
    },
    emit(eventName, data) {
        if(Events.has(eventName)) {
            console.log(`Event emitted: ${eventName}`, data)
            Events.get(eventName).forEach(fn => fn(data))
        }
    },
    clear() {
        Events.clear()
    },
}