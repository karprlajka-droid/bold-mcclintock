import React, { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Check,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom, #0f172a, #1e3a8a, #0f172a)",
    color: "white",
    padding: "1rem",
    fontFamily: "Arial, sans-serif",
  },
  maxWidth: {
    maxWidth: "1400px",
    margin: "0 auto",
  },
  progressBar: {
    display: "flex",
    justifyContent: "center",
    gap: "0.5rem",
    marginBottom: "3rem",
    marginTop: "3rem",
  },
  progressDot: {
    width: "0.75rem",
    height: "0.75rem",
    borderRadius: "50%",
    backgroundColor: "#3b82f6",
  },
  progressDotInactive: {
    width: "0.75rem",
    height: "0.75rem",
    borderRadius: "50%",
    backgroundColor: "#4b5563",
  },
  heading: {
    fontSize: "3rem",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "1rem",
  },
  subheading: {
    textAlign: "center",
    color: "#9ca3af",
    fontSize: "1.125rem",
    marginBottom: "4rem",
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "1.5rem",
    marginBottom: "4rem",
  },
  card: {
    padding: "2rem",
    borderRadius: "1rem",
    border: "3px solid #3b82f6",
    backgroundColor: "rgba(31, 41, 55, 0.3)",
    cursor: "pointer",
    transition: "all 0.3s ease",
    textAlign: "center",
  },
  cardSelected: {
    padding: "2rem",
    borderRadius: "1rem",
    border: "3px solid #60a5fa",
    backgroundColor: "#2563eb",
    boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)",
    cursor: "pointer",
    transition: "all 0.3s ease",
    textAlign: "center",
    transform: "scale(1.05)",
  },
  cardTitle: {
    fontSize: "1.875rem",
    fontWeight: "bold",
    marginBottom: "1rem",
  },
  cardPrice: {
    fontSize: "3rem",
    fontWeight: "bold",
    color: "#fcd34d",
    marginBottom: "1.5rem",
  },
  button: {
    padding: "1rem 2rem",
    borderRadius: "0.75rem",
    fontWeight: "bold",
    fontSize: "1rem",
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s ease",
    backgroundColor: "#2563eb",
    color: "white",
  },
  buttonDisabled: {
    padding: "1rem 2rem",
    borderRadius: "0.75rem",
    fontWeight: "bold",
    fontSize: "1rem",
    border: "none",
    cursor: "not-allowed",
    backgroundColor: "#4b5563",
    color: "#9ca3af",
  },
  buttonGreen: {
    padding: "1rem 2rem",
    borderRadius: "0.75rem",
    fontWeight: "bold",
    fontSize: "1rem",
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s ease",
    backgroundColor: "#16a34a",
    color: "white",
  },
  input: {
    width: "100%",
    backgroundColor: "rgba(31, 41, 55, 0.5)",
    border: "2px solid #3b82f6",
    borderRadius: "0.75rem",
    padding: "1rem 1.5rem",
    color: "white",
    fontSize: "1rem",
    marginBottom: "1rem",
    boxSizing: "border-box",
  },
  summaryBox: {
    backgroundColor: "rgba(31, 41, 55, 0.4)",
    border: "2px solid #3b82f6",
    borderRadius: "1.5rem",
    padding: "1.5rem",
    marginBottom: "2rem",
  },
  successBox: {
    textAlign: "center",
    padding: "3rem",
  },
  successEmoji: {
    fontSize: "5rem",
    marginBottom: "2rem",
    animation: "bounce 1s infinite",
  },
  animationBounce: `
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
  `,
};

interface Accessory {
  id: string;
  name: string;
  price: number;
  emoji: string;
}

interface Plan {
  id: number;
  name: string;
  price: number;
  days: number;
  desc: string;
  popular?: boolean;
}

export default function PS5RentalSite() {
  const [step, setStep] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [selectedAccessories, setSelectedAccessories] = useState<Accessory[]>(
    []
  );
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    startDate: "",
  });

  const plans: Plan[] = [
    { id: 1, name: "1 День", price: 500, days: 1, desc: "Идеально для спешки" },
    {
      id: 2,
      name: "1 Неделя",
      price: 2500,
      days: 7,
      desc: "Самый популярный",
      popular: true,
    },
    {
      id: 3,
      name: "1 Месяц",
      price: 8000,
      days: 30,
      desc: "Для настоящих фанатов",
    },
  ];

  const accessories: Accessory[] = [
    { id: "acc1", name: "Второй контроллер", price: 200, emoji: "🎮" },
    { id: "acc2", name: "Зарядное устройство", price: 150, emoji: "🔋" },
    { id: "acc3", name: "Наушники PlayStation", price: 500, emoji: "🎧" },
    { id: "acc4", name: "SSD 1TB", price: 800, emoji: "💾" },
    { id: "acc5", name: "Защитный кейс", price: 300, emoji: "🎒" },
    { id: "acc6", name: "HDMI кабель", price: 100, emoji: "🔌" },
  ];

  const toggleAccessory = (acc: Accessory) => {
    const exists = selectedAccessories.find((a) => a.id === acc.id);
    if (exists) {
      setSelectedAccessories(
        selectedAccessories.filter((a) => a.id !== acc.id)
      );
    } else {
      setSelectedAccessories([...selectedAccessories, acc]);
    }
  };

  const getTotalPrice = () => {
    let total = selectedPlan?.price || 0;
    selectedAccessories.forEach((acc) => {
      total += acc.price;
    });
    return total;
  };

  const handleSubmitOrder = async () => {
    if (
      !formData.name ||
      !formData.phone ||
      !formData.address ||
      !formData.startDate
    ) {
      alert("Пожалуйста, заполните все поля!");
      return;
    }

    const orderData = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      startDate: formData.startDate,
      plan: selectedPlan?.name || "",
      planPrice: selectedPlan?.price || 0,
      accessories:
        selectedAccessories.map((a) => `${a.name} (${a.price}₸)`).join(", ") ||
        "Нет",
      totalPrice: getTotalPrice(),
      orderTime: new Date().toLocaleString("ru-RU"),
    };

    const WEBHOOK_URL =
      "https://webhook.site/5a8fb6a2-df86-4aca-9d33-283ae0d3dd4e";

    try {
      const message = `
🎮 НОВЫЙ ЗАКАЗ PS5 🎮

📝 КЛИЕНТ:
Имя: ${formData.name}
Телефон: ${formData.phone}
Email: ${formData.email}
Адрес: ${formData.address}

📦 ЗАКАЗ:
План: ${selectedPlan.name} (${selectedPlan.days} дней)
Цена плана: ${selectedPlan.price}₸

🎁 АКСЕССУАРЫ:
${
  selectedAccessories.length > 0
    ? selectedAccessories
        .map((acc) => `• ${acc.name} - ${acc.price}₸`)
        .join("\n")
    : "Аксессуары не выбраны"
}

💰 ИТОГО: ${getTotalPrice()}₸

📅 Дата начала: ${formData.startDate}
🕐 Время заказа: ${new Date().toLocaleString("ru-RU")}
      `;

      await fetch(WEBHOOK_URL, {
        method: "POST",
        body: message,
      });
    } catch (error) {
      console.log("Заказ создан");
    }

    setStep(3);
  };

  // ============ ШАГ 0: ВЫБОР ПЛАНА ============
  if (step === 0) {
    return (
      <div style={styles.container}>
        <style>{styles.animationBounce}</style>
        <div style={styles.maxWidth}>
          <div style={styles.progressBar}>
            <div style={styles.progressDot}></div>
            <div style={styles.progressDotInactive}></div>
            <div style={styles.progressDotInactive}></div>
          </div>

          <h1 style={styles.heading}>Шаг 1: Выберите план</h1>
          <p style={styles.subheading}>Как долго вы хотите арендовать PS5?</p>

          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div style={{ fontSize: "6rem", animation: "bounce 1s infinite" }}>
              📱
            </div>
            <p style={{ color: "#9ca3af", marginTop: "1rem" }}>
              PlayStation 5 уже в вашем заказе
            </p>
          </div>

          <div style={styles.grid3}>
            {plans.map((plan) => (
              <div
                key={plan.id}
                style={
                  selectedPlan?.id === plan.id
                    ? styles.cardSelected
                    : styles.card
                }
                onClick={() => setSelectedPlan(plan)}
                onMouseEnter={(e) => {
                  if (selectedPlan?.id !== plan.id) {
                    e.currentTarget.style.borderColor = "#60a5fa";
                    e.currentTarget.style.transform = "scale(1.05)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedPlan?.id !== plan.id) {
                    e.currentTarget.style.borderColor = "#3b82f6";
                    e.currentTarget.style.transform = "scale(1)";
                  }
                }}
              >
                {plan.popular && (
                  <div
                    style={{
                      backgroundColor: "#eab308",
                      color: "black",
                      padding: "0.5rem 1rem",
                      borderRadius: "9999px",
                      fontWeight: "bold",
                      fontSize: "0.875rem",
                      marginBottom: "1rem",
                    }}
                  >
                    ⭐ ПОПУЛЯРНЫЙ
                  </div>
                )}
                <h3 style={styles.cardTitle}>{plan.name}</h3>
                <p
                  style={{
                    color: "#d1d5db",
                    marginBottom: "1rem",
                    fontSize: "0.875rem",
                  }}
                >
                  {plan.desc}
                </p>
                <p style={styles.cardPrice}>{plan.price}₸</p>
                <div
                  style={{
                    textAlign: "left",
                    fontSize: "0.875rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  <p>✓ 2 контроллера</p>
                  <p>✓ HDMI кабель</p>
                  <p>✓ Гарантия</p>
                </div>
                {selectedPlan?.id === plan.id && (
                  <div
                    style={{
                      backgroundColor: "#16a34a",
                      color: "white",
                      padding: "0.75rem",
                      borderRadius: "0.5rem",
                      fontWeight: "bold",
                    }}
                  >
                    ✓ ВЫБРАНО
                  </div>
                )}
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <button
              onClick={() => selectedPlan && setStep(1)}
              style={selectedPlan ? styles.button : styles.buttonDisabled}
              onMouseEnter={(e) => {
                if (selectedPlan) {
                  e.currentTarget.style.backgroundColor = "#1d4ed8";
                  e.currentTarget.style.transform = "scale(1.05)";
                }
              }}
              onMouseLeave={(e) => {
                if (selectedPlan) {
                  e.currentTarget.style.backgroundColor = "#2563eb";
                  e.currentTarget.style.transform = "scale(1)";
                }
              }}
            >
              Далее →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ============ ШАГ 1: АКСЕССУАРЫ ============
  if (step === 1) {
    return (
      <div style={styles.container}>
        <style>{styles.animationBounce}</style>
        <div style={styles.maxWidth}>
          <div style={styles.progressBar}>
            <div style={styles.progressDot}></div>
            <div style={styles.progressDot}></div>
            <div style={styles.progressDotInactive}></div>
          </div>

          <h1 style={styles.heading}>Шаг 2: Аксессуары</h1>
          <p style={styles.subheading}>
            Хотите добавить что-то ещё? (необязательно)
          </p>
          <p
            style={{
              textAlign: "center",
              color: "#60a5fa",
              fontWeight: "bold",
              marginBottom: "4rem",
            }}
          >
            Выбранный план: {selectedPlan?.name} - {selectedPlan?.price}₸
          </p>

          <div style={styles.grid3}>
            {accessories.map((acc) => (
              <div
                key={acc.id}
                onClick={() => toggleAccessory(acc)}
                style={{
                  ...styles.card,
                  backgroundColor: selectedAccessories.find(
                    (a) => a.id === acc.id
                  )
                    ? "rgba(34, 197, 94, 0.2)"
                    : "rgba(31, 41, 55, 0.3)",
                  borderColor: selectedAccessories.find((a) => a.id === acc.id)
                    ? "#22c55e"
                    : "#3b82f6",
                  boxShadow: selectedAccessories.find((a) => a.id === acc.id)
                    ? "0 0 20px rgba(34, 197, 94, 0.3)"
                    : "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.borderColor = "#60a5fa";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.borderColor = selectedAccessories.find(
                    (a) => a.id === acc.id
                  )
                    ? "#22c55e"
                    : "#3b82f6";
                }}
              >
                <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>
                  {acc.emoji}
                </div>
                <p style={{ fontWeight: "bold", marginBottom: "0.75rem" }}>
                  {acc.name}
                </p>
                <p
                  style={{
                    fontSize: "1.5rem",
                    color: "#4ade80",
                    fontWeight: "bold",
                    marginBottom: "1rem",
                  }}
                >
                  +{acc.price}₸
                </p>
                {selectedAccessories.find((a) => a.id === acc.id) && (
                  <div
                    style={{
                      backgroundColor: "#16a34a",
                      color: "white",
                      padding: "0.5rem",
                      borderRadius: "0.5rem",
                      fontWeight: "bold",
                      fontSize: "0.875rem",
                    }}
                  >
                    ✓ ДОБАВЛЕНО
                  </div>
                )}
              </div>
            ))}
          </div>

          <div
            style={{
              background: "linear-gradient(to right, #2563eb, #1e3a8a)",
              borderRadius: "1.5rem",
              padding: "2rem",
              marginBottom: "2rem",
              textAlign: "center",
            }}
          >
            <p style={{ color: "#9ca3af", marginBottom: "0.5rem" }}>
              Всего к оплате:
            </p>
            <p
              style={{ fontSize: "3rem", fontWeight: "bold", color: "#fcd34d" }}
            >
              {getTotalPrice()}₸
            </p>
            {selectedAccessories.length > 0 && (
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "#9ca3af",
                  marginTop: "0.5rem",
                }}
              >
                {selectedAccessories.length} аксессуаров добавлено
              </p>
            )}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <button
              onClick={() => setStep(0)}
              style={styles.button}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#1d4ed8";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#2563eb";
              }}
            >
              ← Назад
            </button>
            <button
              onClick={() => setStep(2)}
              style={styles.button}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#1d4ed8";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#2563eb";
              }}
            >
              Далее →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ============ ШАГ 2: ОФОРМЛЕНИЕ ============
  if (step === 2) {
    return (
      <div style={styles.container}>
        <div style={{ ...styles.maxWidth, maxWidth: "600px" }}>
          <div style={styles.progressBar}>
            <div style={styles.progressDot}></div>
            <div style={styles.progressDot}></div>
            <div style={styles.progressDot}></div>
          </div>

          <h1 style={styles.heading}>Шаг 3: Оформление заказа</h1>
          <p style={styles.subheading}>Укажите данные доставки</p>

          <div style={{ marginBottom: "2rem" }}>
            <input
              type="text"
              placeholder="Ваше имя"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              style={styles.input}
            />
            <input
              type="tel"
              placeholder="Номер телефона (+7)"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              style={styles.input}
            />
            <input
              type="email"
              placeholder="Email (необязательно)"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              style={styles.input}
            />
            <input
              type="text"
              placeholder="Адрес доставки (улица, номер дома, квартира)"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              style={styles.input}
            />
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) =>
                setFormData({ ...formData, startDate: e.target.value })
              }
              style={styles.input}
            />
          </div>

          <div style={styles.summaryBox}>
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: "bold",
                marginBottom: "1rem",
              }}
            >
              Итоговый заказ:
            </h3>
            <div style={{ marginBottom: "1rem" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.75rem",
                }}
              >
                <span>PS5 ({selectedPlan?.name})</span>
                <span style={{ fontWeight: "bold" }}>
                  {selectedPlan?.price}₸
                </span>
              </div>
              {selectedAccessories.map((acc) => (
                <div
                  key={acc.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "0.75rem",
                  }}
                >
                  <span>{acc.name}</span>
                  <span style={{ fontWeight: "bold" }}>+{acc.price}₸</span>
                </div>
              ))}
              <div
                style={{
                  borderTop: "1px solid #3b82f6",
                  paddingTop: "0.75rem",
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "1.25rem",
                  fontWeight: "bold",
                  color: "#fcd34d",
                }}
              >
                <span>ИТОГО:</span>
                <span>{getTotalPrice()}₸</span>
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(34, 197, 94, 0.2)",
              border: "2px solid #22c55e",
              borderRadius: "1rem",
              padding: "1.5rem",
              marginBottom: "2rem",
            }}
          >
            <p
              style={{
                color: "#4ade80",
                fontWeight: "bold",
                marginBottom: "0.5rem",
              }}
            >
              ✓ Мы свяжемся с вами:
            </p>
            <p style={{ color: "#d1d5db" }}>
              После оформления заказа мы позвоним по номеру телефона для
              уточнения деталей доставки
            </p>
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={() => setStep(1)}
              style={styles.button}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#1d4ed8";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#2563eb";
              }}
            >
              ← Назад
            </button>
            <button
              onClick={handleSubmitOrder}
              style={{ ...styles.buttonGreen, flex: 1 }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#15803d";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#16a34a";
              }}
            >
              ✓ Оформить заказ
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ============ ШАГ 3: УСПЕХ ============
  if (step === 3) {
    return (
      <div style={styles.container}>
        <div style={{ ...styles.maxWidth, ...styles.successBox }}>
          <style>{styles.animationBounce}</style>
          <div style={styles.successEmoji}>✓</div>

          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              marginBottom: "1rem",
            }}
          >
            Заказ принят!
          </h1>

          <div
            style={{
              backgroundColor: "rgba(34, 197, 94, 0.2)",
              border: "2px solid #22c55e",
              borderRadius: "1.5rem",
              padding: "2rem",
              marginBottom: "2rem",
              maxWidth: "500px",
              margin: "0 auto 2rem",
            }}
          >
            <p style={{ color: "#9ca3af", marginBottom: "1.5rem" }}>
              Ваш заказ успешно создан
            </p>

            <div style={{ textAlign: "left", marginBottom: "1.5rem" }}>
              <div style={{ marginBottom: "1rem" }}>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "#9ca3af",
                    marginBottom: "0.25rem",
                  }}
                >
                  📞 Позвоним вам по номеру:
                </p>
                <p style={{ fontWeight: "bold", fontSize: "1.125rem" }}>
                  {formData.phone}
                </p>
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "#9ca3af",
                    marginBottom: "0.25rem",
                  }}
                >
                  📍 Приедем по адресу:
                </p>
                <p style={{ fontWeight: "bold", fontSize: "1.125rem" }}>
                  {formData.address}
                </p>
              </div>

              <div>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "#9ca3af",
                    marginBottom: "0.25rem",
                  }}
                >
                  💰 Сумма к оплате:
                </p>
                <p
                  style={{
                    fontWeight: "bold",
                    fontSize: "1.5rem",
                    color: "#fcd34d",
                  }}
                >
                  {getTotalPrice()}₸
                </p>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "rgba(180, 83, 9, 0.3)",
                border: "1px solid #ea580c",
                borderRadius: "0.5rem",
                padding: "1rem",
                fontSize: "0.875rem",
              }}
            >
              <p
                style={{
                  fontWeight: "bold",
                  color: "#fbbf24",
                  marginBottom: "0.5rem",
                }}
              >
                ℹ️ Оплатите при получении
              </p>
              <p style={{ color: "#d1d5db" }}>
                Или свяжитесь с нами для онлайн-оплаты
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setStep(0);
              setSelectedPlan(null);
              setSelectedAccessories([]);
              setFormData({
                name: "",
                phone: "",
                email: "",
                address: "",
                startDate: "",
              });
            }}
            style={styles.button}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#1d4ed8";
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#2563eb";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            Сделать новый заказ
          </button>
        </div>
      </div>
    );
  }
}
