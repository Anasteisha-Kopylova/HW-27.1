import React from "react";

export default function Contact() {
  return (
    <div className="container mt-4">
      <h1>Контакти</h1>
      <h2>Зв'яжіться зі мною за наступними контактами:</h2>

      <address>
        <p>
          <strong>Телефон:</strong>{" "}
          <a href="tel:+380971922738">+380 97 192 2738</a>
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:kopylova.anastasiia2@gmail.com">
            kopylova.anastasiia2@gmail.com
          </a>
        </p>
        <p>
          <strong>Адреса:</strong>{" "}
          <a
            href="https://www.google.com/maps/place/%D0%9F%D0%BE%D1%87%D0%B0%D0%B9%D0%BD%D0%B0,+1,+Kyiv,+04070/@50.486837,30.4970381,17z/data=!3m1!4b1!4m6!3m5!1s0x40d4cdfdb0673491:0x9e19a9092036910e!8m2!3d50.4868336!4d30.499613!16s%2Fg%2F11x5tfj128?entry=ttu&g_ep=EgoyMDI1MDgwNC4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
          >
            м. Київ, вул. Почайна, 1
          </a>
        </p>
      </address>
    </div>
  );
}
