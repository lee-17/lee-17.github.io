function fetchTransaction() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ message: "Transaction successful!" });
        }, 2000);
    });
}

async function displayTransaction() {
    console.log("Processing transaction...");

    try {
        const data = await fetchTransaction();
        console.log("Success:", data.message);

        document.getElementById("status").innerText =
            "Transaction Successful !";

        document.getElementById("receipt").style.display = "block";
    } catch (error) {
        console.error("Error:", error);

        document.getElementById("status").innerText =
            "Transaction failed. Please try again.";
    }
}

displayTransaction();
