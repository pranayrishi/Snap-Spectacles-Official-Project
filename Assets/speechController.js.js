// @input Asset.SpeechRecognitionModel speechRecognitionModel
// @input Component.Text speechOutputText

var speechRecognizer = null;
var isRecognizing = false;

// Initialize Speech Recognizer
function initializeSpeechRecognizer() {
    speechRecognizer = global.speech.createRecognizer(script.speechRecognitionModel);

    if (speechRecognizer) {
        print("Speech Recognizer created successfully!");

        speechRecognizer.onRecognized.add(onSpeechRecognized);
        startRecognition();
    } else {
        print("Failed to create Speech Recognizer.");
    }
}

// Start recognizing
function startRecognition() {
    if (speechRecognizer && !isRecognizing) {
        speechRecognizer.start();
        isRecognizing = true;
        print("Speech recognition started.");
    }
}

// Stop recognizing (optional)
function stopRecognition() {
    if (speechRecognizer && isRecognizing) {
        speechRecognizer.stop();
        isRecognizing = false;
        print("Speech recognition stopped.");
    }
}

// When speech is recognized
function onSpeechRecognized(eventData) {
    var text = eventData.text;
    print("Recognized Speech: " + text);

    if (script.speechOutputText) {
        script.speechOutputText.text = text;
    }
}

// Initialize on start
initializeSpeechRecognizer();
