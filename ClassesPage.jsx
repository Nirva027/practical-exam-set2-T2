import { useState } from "react";
import TrainerCard from "../components/TrainerCard";

function ClassesPage() {
    const trainers = [
        {
            name: "Rahul Sharma",
            specialization: "Strength Training",
            available: true
        },
        {
            name: "Priya Patel",
            specialization: "Yoga",
            available: false
        },
        {
            name: "Amit Shah",
            specialization: "Cardio Training",
            available: true
        }
    ];

    const [selectedTrainer, setSelectedTrainer] = useState("");
    const [className, setClassName] = useState("");
    const [date, setDate] = useState("");
    const [timeSlot, setTimeSlot] = useState("");

    const handleBooking = (event) => {
        event.preventDefault();

        alert(
            `Booking submitted for ${selectedTrainer} - ${className}`
        );
    };

    return (
        <div>
            <h1>FitZone Classes</h1>

            <h2>Our Trainers</h2>

            {trainers.map((trainer) => (
                <TrainerCard
                    key={trainer.name}
                    name={trainer.name}
                    specialization={trainer.specialization}
                    available={trainer.available}
                />
            ))}

            <hr />

            <h2>Book a Class</h2>

            <form onSubmit={handleBooking}>
                <div>
                    <label>Trainer: </label>

                    <select
                        value={selectedTrainer}
                        onChange={(event) =>
                            setSelectedTrainer(event.target.value)
                        }
                        required
                    >
                        <option value="">
                            Select Trainer
                        </option>

                        {trainers
                            .filter((trainer) => trainer.available)
                            .map((trainer) => (
                                <option
                                    key={trainer.name}
                                    value={trainer.name}
                                >
                                    {trainer.name}
                                </option>
                            ))}
                    </select>
                </div>

                <br />

                <div>
                    <label>Class Name: </label>

                    <input
                        type="text"
                        value={className}
                        onChange={(event) =>
                            setClassName(event.target.value)
                        }
                        placeholder="Enter class name"
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Date: </label>

                    <input
                        type="date"
                        value={date}
                        onChange={(event) =>
                            setDate(event.target.value)
                        }
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Time Slot: </label>

                    <select
                        value={timeSlot}
                        onChange={(event) =>
                            setTimeSlot(event.target.value)
                        }
                        required
                    >
                        <option value="">
                            Select Time
                        </option>

                        <option value="07:00 AM">
                            07:00 AM
                        </option>

                        <option value="10:00 AM">
                            10:00 AM
                        </option>

                        <option value="05:00 PM">
                            05:00 PM
                        </option>

                        <option value="07:00 PM">
                            07:00 PM
                        </option>
                    </select>
                </div>

                <br />

                <button type="submit">
                    Book Class
                </button>
            </form>

            <hr />

            <h3>Current Selection</h3>

            <p>
                Selected Trainer:{" "}
                <strong>
                    {selectedTrainer || "None"}
                </strong>
            </p>

            <p>
                Selected Time Slot:{" "}
                <strong>
                    {timeSlot || "None"}
                </strong>
            </p>
        </div>
    );
}

export default ClassesPage;