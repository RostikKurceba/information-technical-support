let logs = [];

function writeLog(message)
{
    const time = new Date().toLocaleString();

    logs.push({
        time,
        message
    });

    console.log(`[${time}] ${message}`);
}

function validateInput(cpu, users, memory)
{
    if(cpu < 0 || cpu > 100)
        return false;

    if(memory < 0 || memory > 100)
        return false;

    if(users < 0)
        return false;

    return true;
}

function predictLoad()
{
    try
    {
        const cpu =
            Number(document.getElementById("cpu").value);

        const users =
            Number(document.getElementById("users").value);

        const memory =
            Number(document.getElementById("memory").value);

        if(!validateInput(cpu, users, memory))
        {
            document.getElementById("result").innerHTML =
                "Помилка введення даних";

            writeLog("Некоректні дані");
            return;
        }

        const prediction =
            cpu * 0.5 +
            memory * 0.3 +
            users * 0.02;

        let level = "";

        if(prediction < 50)
            level = "Низьке";

        else if(prediction < 80)
            level = "Середнє";

        else
            level = "Пікове";

        document.getElementById("result").innerHTML =
            `Прогноз: ${level} навантаження`;

        savePrediction({
            cpu,
            users,
            memory,
            prediction,
            level
        });

        writeLog("Прогноз успішно виконано");
    }
    catch(error)
    {
        writeLog(error.message);

        document.getElementById("result").innerHTML =
            "Сталася помилка";
    }
}

function savePrediction(data)
{
    localStorage.setItem(
        "lastPrediction",
        JSON.stringify(data)
    );
}