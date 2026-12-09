"use client";

import {
    createContext,
    type FormEvent,
    type ReactNode,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { AnimatePresence } from "motion/react";
import { Aboreto } from "next/font/google";
import * as S from "./reservationStyled";

const titleFont = Aboreto({ weight: "400", subsets: ["latin"] });

type ReservationContextValue = {
    openReservation: (space?: string) => void;
};

type ReservationFields = {
    name: string;
    email: string;
    phone: string;
    date: string;
    time: string;
    guests: string;
    space: string;
    message: string;
    consent: boolean;
};

const EMPTY_FIELDS: ReservationFields = {
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    space: "",
    message: "",
    consent: false,
};

const SPACE_OPTIONS = [
    "Balcão do Itamae",
    "Salão",
    "Bar",
    "Eventos",
    "Ainda não sei",
];
const ReservationContext = createContext<ReservationContextValue | null>(null);

export function useReservation() {
    const context = useContext(ReservationContext);

    if (!context) {
        throw new Error("useReservation deve ser usado dentro de ReservationProvider.");
    }

    return context;
}

function localDateString() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function ReservationModal({
    initialSpace,
    onClose,
}: {
    initialSpace: string;
    onClose: () => void;
}) {
    const [fields, setFields] = useState<ReservationFields>(() => ({
        ...EMPTY_FIELDS,
        space: initialSpace || "",
    }));

    const [website, setWebsite] = useState("");
    const [today] = useState(() => localDateString());
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const isSendingRef = useRef(false);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" && !isSendingRef.current) {
                onClose();
            }
        };

        window.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [onClose]);

    const updateField = <K extends keyof ReservationFields>(
        key: K,
        value: ReservationFields[K],
    ) => {
        setFields((current) => ({ ...current, [key]: value }));
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (status === "sending") return;

        try {
            isSendingRef.current = true;
            setStatus("sending");
            setErrorMessage("");

            // Envia a solicitação para o backend.
            const response = await fetch("/api/reservas", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...fields,
                    website,
                }),
            });

            const result = (await response.json()) as {
                message?: string;
            };

            if (!response.ok) {
                throw new Error(
                    result.message || "Não foi possível enviar sua solicitação.",
                );
            }

            isSendingRef.current = false;
            setStatus("success");

        } catch (error) {
            isSendingRef.current = false;
            setStatus("error");

            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Não foi possível enviar agora. Tente novamente em instantes.",
            );
        }
    };
    return (
        <S.Backdrop
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && status !== "sending") {
                    onClose();
                }
            }}
            role="presentation"
        >
            <S.Modal
                role="dialog"
                aria-modal="true"
                aria-labelledby="reservation-title"
                initial={{ opacity: 0, y: 22, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.99 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
                <S.CloseButton
                    type="button"
                    onClick={onClose}
                    disabled={status === "sending"}
                    aria-label="Fechar formulário de reserva"
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        width="20"
                        height="20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    >
                        <path d="M5 5L19 19M19 5L5 19" />
                    </svg>
                </S.CloseButton>

                <S.Scroll>
                    <S.Content>
                        <S.CircleTop aria-hidden="true" />
                        <S.CircleBottom aria-hidden="true" />

                        <S.Header>
                            <S.Eyebrow>Umami Sushi</S.Eyebrow>

                            <S.Title id="reservation-title" className={titleFont.className}>
                                {status === "success" ? "Solicitação enviada" : "Faça sua reserva"}
                            </S.Title>

                            <S.Description>
                                {status === "success"
                                    ? "Recebemos seus dados. Nossa equipe entrará em contato para confirmar a disponibilidade."
                                    : "Preencha os dados abaixo. Nossa equipe receberá sua solicitação e retornará para confirmar os detalhes."}
                            </S.Description>
                        </S.Header>

                        {status === "success" ? (
                            <S.Success>
                                <p>Obrigado pelo interesse em viver essa experiência com a gente!</p>

                                <S.Button type="button" onClick={onClose}>
                                    Fechar
                                </S.Button>
                            </S.Success>
                        ) : (
                        <S.Form onSubmit={handleSubmit}>
                            <S.Row>
                                <S.Label>
                                    Nome completo *
                                    <input
                                        name="name"
                                        autoComplete="name"
                                        value={fields.name}
                                        onChange={(event) => updateField("name", event.target.value)}
                                        placeholder="Seu nome"
                                        maxLength={120}
                                        required
                                    />
                                </S.Label>

                                <S.Label>
                                    Telefone / WhatsApp *
                                    <input
                                        name="phone"
                                        type="tel"
                                        autoComplete="tel"
                                        value={fields.phone}
                                        onChange={(event) => updateField("phone", event.target.value)}
                                        placeholder="(41) 99999-9999"
                                        maxLength={30}
                                        required
                                    />
                                </S.Label>
                            </S.Row>

                            <S.Label>
                                E-mail *
                                <input
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={fields.email}
                                    onChange={(event) => updateField("email", event.target.value)}
                                    placeholder="voce@email.com"
                                    maxLength={254}
                                    required
                                />
                            </S.Label>

                            <S.RowThree>
                                <S.Label>
                                    Data desejada *
                                    <input
                                        name="date"
                                        type="date"
                                        min={today || undefined}
                                        value={fields.date}
                                        onChange={(event) => updateField("date", event.target.value)}
                                        required
                                    />
                                </S.Label>

                                <S.Label>
                                    Horário *
                                    <input
                                        name="time"
                                        type="time"
                                        value={fields.time}
                                        onChange={(event) => updateField("time", event.target.value)}
                                        required
                                    />
                                </S.Label>

                                <S.Label>
                                    Pessoas *
                                    <select
                                        name="guests"
                                        value={fields.guests}
                                        onChange={(event) => updateField("guests", event.target.value)}
                                        required
                                    >
                                        {Array.from({ length: 20 }, (_, index) => String(index + 1)).map(
                                            (number) => (
                                                <option key={number} value={number}>
                                                    {number} {number === "1" ? "pessoa" : "pessoas"}
                                                </option>
                                            ),
                                        )}
                                    </select>
                                </S.Label>
                            </S.RowThree>

                            <S.Label>
                                Espaço de preferência
                                <select
                                    name="space"
                                    value={fields.space}
                                    onChange={(event) => updateField("space", event.target.value)}
                                >
                                    <option value="">Selecione uma opção</option>
                                    {SPACE_OPTIONS.map((space) => (
                                        <option key={space} value={space}>
                                            {space}
                                        </option>
                                    ))}
                                </select>
                            </S.Label>

                            <S.Label>
                                Observações (opcional)
                                <textarea
                                    name="message"
                                    value={fields.message}
                                    onChange={(event) => updateField("message", event.target.value)}
                                    placeholder="Conte algo que nossa equipe deva saber."
                                    maxLength={1500}
                                    rows={3}
                                />
                            </S.Label>

                            <S.Honeypot
                                aria-hidden="true"
                            >
                                Não preencher
                                <input
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={website}
                                    onChange={(event) => setWebsite(event.target.value)}
                                />
                            </S.Honeypot>

                            <S.Consent>
                                <input
                                    type="checkbox"
                                    checked={fields.consent}
                                    onChange={(event) => updateField("consent", event.target.checked)}
                                    required
                                />

                                <span>
                                    Concordo que meus dados sejam utilizados pela equipe do Umami Sushi para
                                    tratar esta solicitação. *
                                </span>
                            </S.Consent>

                            {status === "error" && (
                                <S.ErrorMessage role="alert">{errorMessage}</S.ErrorMessage>
                            )}

                            <S.Footer>
                                <S.Hint>* Campos obrigatórios</S.Hint>

                                <S.Button type="submit" disabled={status === "sending"}>
                                    {status === "sending" ? "Enviando..." : "Enviar solicitação"}
                                </S.Button>
                            </S.Footer>
                        </S.Form>
                        )}
                    </S.Content>
                </S.Scroll>
            </S.Modal>
        </S.Backdrop>
    );
}

export default function ReservationProvider({ children }: { children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const [initialSpace, setInitialSpace] = useState("");
    const [modalInstance, setModalInstance] = useState(0);
    const hasHistoryEntryRef = useRef(false);

    useEffect(() => {
        const handlePopState = () => {
            if (!hasHistoryEntryRef.current) return;

            hasHistoryEntryRef.current = false;
            setOpen(false);
        };

        window.addEventListener("popstate", handlePopState);

        return () => {
            window.removeEventListener("popstate", handlePopState);
        };
    }, []);

    const openReservation = useCallback((space = "") => {
        if (!hasHistoryEntryRef.current) {
            window.history.pushState(
                { reservationModal: true },
                "",
            );

            hasHistoryEntryRef.current = true;
        }

        setInitialSpace(space);
        setModalInstance((current) => current + 1);
        setOpen(true);
    }, []);

    const closeReservation = useCallback(() => {
        setOpen(false);

        if (hasHistoryEntryRef.current) {
            hasHistoryEntryRef.current = false;
            window.history.back();
        }
    }, []);

    const contextValue = useMemo(
        () => ({ openReservation }),
        [openReservation],
    );

    return (
        <ReservationContext.Provider value={contextValue}>
            {children}

            <AnimatePresence>
                {open && (
                    <ReservationModal
                        key={modalInstance}
                        initialSpace={initialSpace}
                        onClose={closeReservation}
                    />
                )}
            </AnimatePresence>
        </ReservationContext.Provider>
    );
}