import { useState } from "react";

export default function UseLocalStorage<T>(key:string, initialValue: T): [T, (value: T) => void] {
    const [value, setValue] = useState<T>(() => {
        const saved = localStorage.getItem(key);
        return saved ? (JSON.parse(saved) as T) : initialValue;
    });

    const save = (newValue: T) => {
        setValue(newValue);
        try {
            if (newValue === null || newValue === undefined) {
                localStorage.removeItem(key);
            } else {
                localStorage.setItem(key, JSON.stringify(newValue));
            }
        } catch {
            // localStorage cheio ou indisponível — mantém só o estado em memória
        }
    }

    return [value, save];
}