import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactMessage {
    id: bigint;
    name: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export type Time = bigint;
export interface backendInterface {
    /**
     * / Clear all contact messages (admin action)
     */
    clearMessages(): Promise<void>;
    /**
     * / Get all contact messages (admin view).
     */
    getAllMessages(): Promise<Array<ContactMessage>>;
    /**
     * / Get a message by id.
     */
    getMessage(id: bigint): Promise<ContactMessage>;
    /**
     * / Submit a new contact message.
     */
    submitMessage(name: string, phone: string, message: string): Promise<void>;
}
