
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Scissors,
  UserRound
} from "lucide-react";
import "./Booking.css";

const services = [
  { id: "haircut", name: "Мужская стрижка", price: 600, duration: 45 },
  { id: "machine", name: "Стрижка машинкой", price: 400, duration: 30 },
  { id: "beard", name: "Оформление бороды", price: 350, duration: 30 },
  { id: "complex", name: "Комплексный уход", price: 850, duration: 75 }
];

const barbers = [
  { id: "alexander", name: "Александр Мельник" },
  { id: "maxim", name: "Максим Коваленко" },
  { id: "dmitry", name: "Дмитрий Шевченко" }
];

const timeSlots = [
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30"
];

function getLocalDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function Booking() {
  const [selectedService, setSelectedService] = useState("haircut");
  const [selectedBarber, setSelectedBarber] = useState("alexander");
  const [selectedDate, setSelectedDate] = useState(getLocalDate());
  const [selectedTime, setSelectedTime] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const service = services.find(
    (item) => item.id === selectedService
  );

  const barber = barbers.find(
    (item) => item.id === selectedBarber
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!service || !barber || !selectedTime) {
      return;
    }

    setSubmitted(true);
  }

  function resetBooking() {
    setSubmitted(false);
    setSelectedTime("");
    setCustomerName("");
    setCustomerPhone("");
  }

  return (
    <section className="booking section" id="booking">
      <div className="container">
        <div className="booking-heading">
          <div className="section-label">ONLINE APPOINTMENT</div>

          <h2 className="section-title">
            ТВОЙ СТИЛЬ.
            <br />
            <span className="accent">ТВОЁ ВРЕМЯ.</span>
          </h2>

          <p className="section-description">
            Выбери услугу, мастера и удобное время.
            Мы позаботились об остальном.
          </p>
        </div>

        {submitted ? (
          <div className="booking-success">
            <div className="booking-success-icon">
              <CheckCircle2 size={42} />
            </div>

            <span className="section-label">ЗАЯВКА СФОРМИРОВАНА</span>

            <h3>Спасибо, {customerName}!</h3>

            <p>
              Твои данные заполнены. Сейчас это демонстрационный
              режим: заявка ещё не отправлена в барбершоп.
            </p>

            <div className="booking-summary">
              <div>
                <span>УСЛУГА</span>
                <strong>{service?.name}</strong>
              </div>
              <div>
                <span>МАСТЕР</span>
                <strong>{barber?.name}</strong>
              </div>
              <div>
                <span>ДАТА И ВРЕМЯ</span>
                <strong>{selectedDate} · {selectedTime}</strong>
              </div>
              <div>
                <span>СТОИМОСТЬ</span>
                <strong>{service?.price} ₴</strong>
              </div>
              <div>
                <span>ТЕЛЕФОН</span>
                <strong>{customerPhone}</strong>
              </div>
            </div>

            <button
              type="button"
              className="button"
              onClick={resetBooking}
            >
              Новая запись
              <ArrowRight size={17} />
            </button>
          </div>
        ) : (
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="booking-step">
              <div className="booking-step-heading">
                <span className="booking-step-number">01</span>
                <div>
                  <h3>Выбери услугу</h3>
                  <p>Что будем делать?</p>
                </div>
              </div>

              <div className="booking-services">
                {services.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`booking-service ${
                      selectedService === item.id
                        ? "booking-service-active"
                        : ""
                    }`}
                    onClick={() => setSelectedService(item.id)}
                  >
                    <span className="booking-service-icon">
                      <Scissors size={20} />
                    </span>

                    <span className="booking-service-info">
                      <strong>{item.name}</strong>
                      <small>{item.duration} минут</small>
                    </span>

                    <span className="booking-service-price">
                      {item.price} ₴
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="booking-divider" />

            <div className="booking-step">
              <div className="booking-step-heading">
                <span className="booking-step-number">02</span>
                <div>
                  <h3>Выбери мастера</h3>
                  <p>К кому записываемся?</p>
                </div>
              </div>

              <div className="booking-barbers">
                {barbers.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`booking-barber ${
                      selectedBarber === item.id
                        ? "booking-barber-active"
                        : ""
                    }`}
                    onClick={() => setSelectedBarber(item.id)}
                  >
                    <UserRound size={19} />
                    <span>{item.name}</span>
                    {selectedBarber === item.id && (
                      <CheckCircle2 size={16} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="booking-divider" />

            <div className="booking-step">
              <div className="booking-step-heading">
                <span className="booking-step-number">03</span>
                <div>
                  <h3>Дата и время</h3>
                  <p>Когда тебе удобно?</p>
                </div>
              </div>

              <label className="booking-date-label">
                <CalendarDays size={18} />
                <span>Выбери дату</span>
                <input
                  type="date"
                  value={selectedDate}
                  min={getLocalDate()}
                  onChange={(event) => {
                    setSelectedDate(event.target.value);
                    setSelectedTime("");
                  }}
                  required
                />
              </label>

              <div className="booking-time-heading">
                <Clock3 size={17} />
                <span>Доступное время</span>
              </div>

              <div className="booking-time-slots">
                {timeSlots.map((time) => (
                  <button
                    type="button"
                    key={time}
                    className={`booking-time ${
                      selectedTime === time
                        ? "booking-time-active"
                        : ""
                    }`}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>

              <p className="booking-demo-note">
                Время пока демонстрационное. Реальную занятость
                слотов подключим через базу данных.
              </p>
            </div>

            <div className="booking-divider" />

            <div className="booking-step">
              <div className="booking-step-heading">
                <span className="booking-step-number">04</span>
                <div>
                  <h3>Твои контакты</h3>
                  <p>Чтобы мы могли связаться с тобой</p>
                </div>
              </div>

              <div className="booking-inputs">
                <label className="booking-input-group">
                  <span>ТВОЁ ИМЯ</span>
                  <input
                    type="text"
                    placeholder="Например, Александр"
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                    autoComplete="name"
                    maxLength={80}
                    required
                  />
                </label>

                <label className="booking-input-group">
                  <span>НОМЕР ТЕЛЕФОНА</span>
                  <input
                    type="tel"
                    placeholder="+380 XX XXX XX XX"
                    value={customerPhone}
                    onChange={(event) => setCustomerPhone(event.target.value)}
                    autoComplete="tel"
                    maxLength={20}
                    required
                  />
                </label>
              </div>
            </div>

            <div className="booking-submit-area">
              <div className="booking-total">
                <span>СТОИМОСТЬ УСЛУГИ</span>
                <strong>{service?.price ?? 0} ₴</strong>
                <small>{service?.duration ?? 0} минут</small>
              </div>

              <button
                type="submit"
                className="button booking-submit"
                disabled={!selectedTime}
              >
                Подтвердить заявку
                <ArrowUpRight size={18} />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
