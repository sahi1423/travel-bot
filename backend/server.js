const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

const destinations = {
    paris: "Paris is a beautiful city known for the Eiffel Tower, the Louvre Museum, and its charming streets.",
    rome: "Rome is a historic city with landmarks like the Colosseum, Roman Forum, and Vatican City.",
    tokyo: "Tokyo is a bustling metropolis that blends traditional culture with futuristic technology.",
    london: "London, the capital of England and the United-Kingdom, is a 21st-century city with history stretching back to Roman times.",
    barcelona: "Barcelona, the cosmopolitan capital of Spain’s Catalonia region, is known for its art and architecture.",
    prague: "Prague, capital city of the Czech Republic, is bisected by the Vltava River.",
    sydney: "Sydney, capital of New South Wales and one of Australia's largest cities, is best known for its harbourfront Sydney Opera House, with a distinctive sail-like design.",
    santorini: "Santorini is one of the Cyclades islands in the Aegean Sea.",
    bali: "Bali is a province of Indonesia and the westernmost of the Lesser Sunda Islands.",
    kyoto: "Kyoto, once the capital of Japan, is a city on the island of Honshu."
};

const intents = {
    get_destination_info: {
        keywords: ["about", "tell me about", "what to see in", "describe", "info on"],
        entities: Object.keys(destinations)
    },
    generate_packing_list: {
        keywords: ["pack for", "packing list for", "what to pack for"],
        entities: ["a week in", "a 3-day trip to", "a weekend in"]
    },
    translate_phrase: {
        keywords: ["translate", "how to say", "say"],
        entities: ["hello in", "goodbye in", "thank you in"]
    }
};

const getResponse = (message) => {
    const lowerCaseMessage = message.toLowerCase();

    for (const destination in destinations) {
        if (lowerCaseMessage.includes(destination)) {
            return destinations[destination];
        }
    }

    for (const intent in intents) {
        for (const keyword of intents[intent].keywords) {
            if (lowerCaseMessage.includes(keyword)) {
                if (intent === "generate_packing_list") {
                    return "I can help with packing lists. What is your destination and for how long?";
                } else if (intent === "translate_phrase") {
                    return "I can help with translations. What phrase do you want to translate and to which language?";
                }
            }
        }
    }

    return "I'm sorry, I don't understand. You can ask me about destinations, packing lists, or translations.";
};

app.post('/chat', (req, res) => {
    const { message } = req.body;
    const response = getResponse(message);
    res.json({ response });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});