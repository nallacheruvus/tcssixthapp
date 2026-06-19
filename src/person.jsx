export default function reducer(state = {person:'', value: {} }, action) {
    switch (action.type) {
        case "Person":
            return {
                person:JSON.stringify(action.value)
            }
        default:
            return {
                person: JSON.stringify({})
            }
    }
}