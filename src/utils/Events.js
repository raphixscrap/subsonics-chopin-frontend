const Events = new Map()

export default {
    on(eventName, fn) {
        if(!Events.has(eventName)) {
            Events.set(eventName, [])
        }

        Events.get(eventName).push(fn)
    },

    off(eventName, fn) {
        throw {message:'Not implemented'}
    },
    emit(eventName, data) {
        if(Events.has(eventName)) {
            Events.get(eventName).forEach(fn => fn(data))
        }
    },
    clear() {
        Events.clear()
    },
}