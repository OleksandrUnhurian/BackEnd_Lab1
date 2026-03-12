async function fetchTodos() {

    try {

        const response = await fetch(
            "https://gorest.co.in/public/v2/todos"
        );

        const data = await response.json();
        console.log("API response:", data);
        const result = data.map((t) => ({
            id: t.id,
            title: t.title,
            user_id: t.user_id,
            deu_on: t.due_on
        }));

        console.log(result);

    } catch (error) {

        console.error("API error:", error);

    }
}

module.exports = { fetchTodos };