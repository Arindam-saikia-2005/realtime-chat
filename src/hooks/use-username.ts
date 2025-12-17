import { nanoid } from "nanoid";
import { useEffect, useState } from "react";

export const useUsername = () => {
    const [username, setUsername] = useState("");

    const PEOPLE = ["Arindam", "harkirat", "Jhon", "Bhargab"];
    const STORAGE_KEY = "chat_username";

    const generatedUsername = () => {
        const word = PEOPLE[Math.floor(Math.random() * PEOPLE.length)];
        return `anonymouse-${word}-${nanoid(5)}`;
    };

    useEffect(() => {
        function main() {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                setUsername(stored);
                return;
            }
            const generated = generatedUsername();
            localStorage.setItem(STORAGE_KEY, generated);
            setUsername(generated);
        }
        main();
    }, [])

    return {username}
}