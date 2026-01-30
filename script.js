function generateCard() {
    let NumOfCard = document.getElementById("NumOfCard").value;
    let cardName = document.getElementById("cardName").value;
    let amount = document.getElementById("amount").value;
    let displayCard = document.getElementById("displayCard");
    let cardLength = 16;

    displayCard.innerHTML = "";
    if (NumOfCard != "" && cardName != 0 && amount != 0) {
        if (NumOfCard < 1) {
            errorMsg.style.display = "block";
            errorMsg.innerHTML = `<p class='text-[1em] text-red-500'>Enter a valid number of cards!!!</p>`;
        } else {
            for (let i = 0; i < NumOfCard; i++) {
                let cardNumber = "";
                for (let j = 0; j < cardLength; j++) {
                    cardNumber += Math.floor(Math.random() * 10);
                }

                errorMsg.style.display = "none";
                displayCard.innerHTML += `<div class=' rounded-[10px] bg-gray-200 px-3 py-2 flex flex-col mb-5 gap-3 mx-auto w-full'>
                    <div class='flex justify-between'>
                        <p class='sm:text-[1em] text-[.9em] font-semibold'>${cardName}</p> <p class='sm:text-[1em] text-[.9em] font-semibold'>₦${amount}</p>     
                    </div>
                    <div class='flex justify-between items-center sm:text-[1.25em] text-[1.09em]'>
                            ${cardNumber}
                            <p class='text-[.8em]'>*311*PIN#</p>
                        </div>
                </div>`;
            }
        }
    } else {
        errorMsg.style.display = "block";
    }
}
