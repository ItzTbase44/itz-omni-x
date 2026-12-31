const messages={en:"Welcome to IT’z OMNI X",bn:"IT’z OMNI X-এ স্বাগতম",ar:"مرحبًا بك في IT’z OMNI X",hi:"IT’z OMNI X में आपका स्वागत है",ur:"IT’z OMNI X میں خوش آمدید"};
export function greeting(language){return messages[String(language||"en").split("-")[0]]||messages.en;}
