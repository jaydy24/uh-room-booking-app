async function getRooms() {
    const response = await fetch("/api/rooms");

    if (!response.ok) {
        throw new Error("Failed to load rooms");
    }

    return response.json();
}

async function getRoomById(id) {
    const response = await fetch(`/api/rooms/${id}`);

    if (!response.ok) {
        throw new Error("Room not found");
    }

    return response.json();
}

async function getBookings() {
    const response = await fetch("/api/bookings");

    if (!response.ok) {
        throw new Error("Failed to load bookings");
    }

    return response.json();
}

async function createBooking(booking) {
    const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(booking)
    });

    if (!response.ok) {
        throw new Error("Failed to create booking");
    }

    return response.json();
}

async function deleteBooking(id) {
    const response = await fetch(`/api/bookings/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to cancel booking");
    }

    return response.json();
}