from django.shortcuts import render
from django.conf import settings
from groq import Groq

client = Groq(api_key=settings.GROQ_API_KEY)

def chat_view(request):
    bot_reply = ""
    user_message = ""

    if request.method == "POST":
        user_message = request.POST.get("user_input")

        try:
            response = client.chat.completions.create(
                model="llama-3.1-8b-instant",
                messages=[
                    {"role": "system", "content": "You are a helpful AI chatbot."},
                    {"role": "user", "content": user_message}
                ]
            )

            bot_reply = response.choices[0].message.content

        except Exception as e:
            bot_reply = "API Error: " + str(e)

    return render(request, "chat.html", {
        "bot_reply": bot_reply,
        "user_message": user_message
    })


