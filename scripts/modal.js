(() => {
    const modal = document.getElementById("modal-window");
    const openButton = document.getElementById("create-button");
    const closeButton = document.getElementById("modal-close");
    const cancelButton = document.getElementById("modal-cancel");
    const saveButton = modal.querySelector(".modal-window__button--primary");
    const title = document.getElementById("modal-title");

    const form = modal.querySelector(".modal-window__form");
    const firstName = document.getElementById("modal-first-name");
    const lastName = document.getElementById("modal-last-name");
    const email = document.getElementById("modal-email");
    const phone = document.getElementById("modal-phone");
    const service = document.getElementById("modal-service");
    const status = document.getElementById("modal-status");
    const createdAt = document.getElementById("modal-created-at");
    const manager = document.getElementById("modal-manager");
    const comment = document.getElementById("modal-comment");

    const state = {
        mode: "create",   // "create" | "edit"
        id: null,
        snapshot: null,   // снимок для dirty-check
        saving: false
    };

    const MODAL_SERVICE_MAP = {
        // данные хранят "Интернет + ТВ", "Переезд" и т.п.
        // в селекте опций меньше — нормализуем
        normalize: (value) => {
            if (!value) return "Переезд подключения";
            if (value.includes("Переезд")) return "Переезд подключения";
            if (value.includes("IPTV")) return "IPTV пакет";
            if (value.includes("Роутер")) return "Роутер";
            if (value.includes("Интернет")) return "Интернет";
            return value;
        }
    };

    const setFieldError = (field, message) => {
        const wrapper = field.closest(".modal-window__field");
        if (!wrapper) return;
        wrapper.classList.toggle("modal-window__field--invalid", Boolean(message));
        let errorEl = wrapper.querySelector(".modal-window__error");
        if (!message) {
            if (errorEl) errorEl.remove();
            return;
        }
        if (!errorEl) {
            errorEl = document.createElement("span");
            errorEl.className = "modal-window__error";
            wrapper.appendChild(errorEl);
        }
        errorEl.textContent = message;
    };

    const clearErrors = () => {
        modal.querySelectorAll(".modal-window__field--invalid").forEach((el) => {
            el.classList.remove("modal-window__field--invalid");
        });
        modal.querySelectorAll(".modal-window__error").forEach((el) => el.remove());
    };

    const readForm = () => ({
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        service: service.value,
        status: status.value,
        createdAt: createdAt.value.trim(),
        manager: manager.value,
        comment: comment.value.trim()
    });

    const writeForm = (data) => {
        const [first = "", ...rest] = (data.name || "").split(" ");
        firstName.value = data.firstName ?? first;
        lastName.value = data.lastName ?? rest.join(" ");
        email.value = data.email ?? "";
        phone.value = data.phone ?? "";
        service.value = data.serviceValue ?? MODAL_SERVICE_MAP.normalize(data.service);
        status.value = data.status ?? "Ожидает";
        createdAt.value = data.createdAt ?? data.date ?? "";
        manager.value = data.manager ?? manager.options[0].value;
        comment.value = data.comment ?? "";
    };

    const setSaving = (isSaving) => {
        state.saving = isSaving;
        saveButton.disabled = isSaving;
        saveButton.classList.toggle("modal-window__button--loading", isSaving);
        saveButton.textContent = isSaving ? "Сохранение…" : "Сохранить";
        modal.querySelectorAll("input, select, textarea, button").forEach((el) => {
            if (el === saveButton) return;
            el.disabled = isSaving;
        });
    };

    const isDirty = () => {
        if (!state.snapshot) return false;
        const current = JSON.stringify(readForm());
        return current !== state.snapshot;
    };

    const tryClose = () => {
        if (state.saving) return; // не закрываем во время сохранения
        if (isDirty()) {
            const ok = confirm("В форме есть несохранённые изменения. Закрыть без сохранения?");
            if (!ok) return;
        }
        closeModal();
    };

    const openModal = (options = {}) => {
        clearErrors();
        state.mode = options.mode || "create";
        state.id = options.id || null;

        if (state.mode === "create") {
            title.textContent = "Новая заявка";
            writeForm({
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                serviceValue: service.options[0].value,
                status: "Ожидает",
                createdAt: new Date().toLocaleString("ru-RU", { dateStyle: "short", timeStyle: "short" }),
                manager: manager.options[0].value,
                comment: ""
            });
        } else {
            const application = store?.[state.id];
            if (!application) return;
            title.textContent = `Редактирование заявки #${state.id}`;
            writeForm(application);
        }

        state.snapshot = JSON.stringify(readForm());
        modal.classList.remove("modal-window--disabled");
        modal.classList.add("modal-window--enabled");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");

        // фокус на первое поле
        setTimeout(() => firstName.focus(), 0);
    };

    const closeModal = () => {
        modal.classList.remove("modal-window--enabled");
        modal.classList.add("modal-window--disabled");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        state.snapshot = null;
        state.id = null;
        state.mode = "create";
        setSaving(false);
        clearErrors();
    };

    // экспорт наружу для строк таблицы
    window.openApplicationModal = (id) => openModal({ mode: "edit", id });

    // ---------- Валидация ----------
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validate = () => {
        clearErrors();
        let ok = true;

        if (!firstName.value.trim()) {
            setFieldError(firstName, "Укажите имя");
            ok = false;
        }
        if (!lastName.value.trim()) {
            setFieldError(lastName, "Укажите фамилию");
            ok = false;
        }
        if (!email.value.trim()) {
            setFieldError(email, "Укажите email");
            ok = false;
        } else if (!EMAIL_RE.test(email.value.trim())) {
            setFieldError(email, "Некорректный email");
            ok = false;
        }
        if (!service.value) {
            setFieldError(service, "Выберите услугу");
            ok = false;
        }
        if (!status.value) {
            setFieldError(status, "Выберите статус");
            ok = false;
        }

        return ok;
    };

    // ---------- Сохранение ----------
    saveButton.addEventListener("click", async () => {
        if (state.saving) return;
        if (!validate()) return;

        const data = readForm();
        const payload = {
            name: `${data.firstName} ${data.lastName}`.trim(),
            email: data.email,
            service: data.service,
            status: data.status,
            summ: "0 ₽",
            date: data.createdAt || new Date().toISOString().slice(0, 10),
            sla: "—",
            phone: data.phone,
            manager: data.manager,
            comment: data.comment
        };

        setSaving(true);
        try {
            if (state.mode === "create") {
                await mockService.create(payload);
            } else {
                await mockService.update(state.id, payload);
            }
            state.snapshot = JSON.stringify(readForm());
            closeModal();
            renderTable();
            updateWidgets();
        } catch (error) {
            // форма остаётся открытой, значения на месте
            alert(error.message || "Не удалось сохранить заявку");
        } finally {
            setSaving(false);
        }
    });

    // ---------- Обработчики закрытия ----------
    openButton.addEventListener("click", () => openModal({ mode: "create" }));
    closeButton.addEventListener("click", tryClose);
    cancelButton.addEventListener("click", tryClose);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) tryClose();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("modal-window--enabled")) {
            tryClose();
        }
    });
})();