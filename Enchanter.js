const {Telegraf} = require('telegraf')
const keep_alive = require('./keep_alive.js')

bot = new Telegraf('6645474596:AAHBZZM6E7ES6O-OqMs8QBOB-XGI4vqNEt8')

bot.command('start', ctx => {
  bot.telegram.sendMessage(ctx.chat.id, `Hi ${ctx.from.first_name}!\nWelcome to the Minecraft Enchant Language Translator bot! With this bot you can translate any word to an Minecraft Enchant Language!\nWrite anything and wait until I translate it.`)

})

bot.on('text', ctx => {
  let word = ctx.message.text
  let tr = word.toLowerCase().split("")
  let newer = []
  for (var i = 0; i < tr.length; i++) {
    if (tr[i] == "a"){
      newer.push("ᔑ")
    }
    else if (tr[i] == "b") {
      newer.push("ʖ")
    }
    else if (tr[i] == "c") {
      newer.push("ᓵ")
    }
    else if (tr[i] == "d") {
      newer.push("↸")
    }
    else if (tr[i] == "e") {
      newer.push("ᒷ")
    }
    else if (tr[i] == "f") {
      newer.push("⎓")
    }
    else if (tr[i] == "g") {
      newer.push("⊣")
    }
    else if (tr[i] == "h") {
      newer.push("⍑")
    }
    else if (tr[i] == "i") {
      newer.push("╎")
    }
    else if (tr[i] == "j") {
      newer.push("⋮")
    }
    else if (tr[i] == "k") {
      newer.push("ꖌ")
    }
    else if (tr[i] == "l") {
      newer.push('ꖎ')
    }
    else if (tr[i] == "m") {
      newer.push('ᒲ')
    }
    else if (tr[i] == "n") {
      newer.push('リ')
    }
    else if (tr[i] == "o") {
      newer.push('𝙹')
    }
    else if (tr[i] == "p") {
      newer.push('!¡')
    }
    else if (tr[i] == "q") {
      newer.push('ᑑ')
    }
    else if (tr[i] == "r") {
      newer.push('∷')
    }
    else if(tr[i] == "s") {
      newer.push('ᓭ')
    }
    else if(tr[i] == "t") {
      newer.push('ℸ')
    }
    else if(tr[i] == "u") {
      newer.push('⚍')
    }
    else if(tr[i] == "v") {
      newer.push('⍊')
    }
    else if(tr[i] == "w") {
      newer.push('∴')
    }
    else if (tr[i] == "x") {
      newer.push('/')
    }
    else if(tr[i] == "y") {
      newer.push('||')
    }
    else if (tr[i] == "z") {
      newer.push('⨅')
    }
    else if (tr[i] == "ᔑ") {
      newer.push("a")
    }
    else if (tr[i] == "ʖ") {
      newer.push("b")
    }
    else if (tr[i] == "ᓵ") {
      newer.push("c")
    }
    else if (tr[i] == "↸") {
      newer.push("d")
    }
    else if (tr[i] == "ᒷ") {
      newer.push("e")
    }
    else if (tr[i] == "⎓") {
      newer.push("f")
    }
    else if (tr[i] == "⊣") {
      newer.push("g")
    }
    else if (tr[i] == "⍑") {
      newer.push("h")
    }
    else if (tr[i] == "╎") {
      newer.push("i")
    }
    else if (tr[i] == "⋮") {
      newer.push("j")
    }
    else if (tr[i] == "ꖌ") {
      newer.push("k")
    }
    else if (tr[i] == "ꖎ") {
      newer.push("l")
    }
    else if (tr[i] == "ᒲ") {
      newer.push("m")
    }
    else if (tr[i] == "リ") {
      newer.push("n")
    }
    else if (tr[i] == "𝙹") {
      newer.push("o")
    }
    else if (tr[i] == "!¡") {
      newer.push("p")
    }
    else if (tr[i] == "ᑑ") {
      newer.push("q")
    }
    else if (tr[i] == "∷") {
      newer.push("r")
    }
    else if (tr[i] == "ᓭ") {
      newer.push("s")
    }
    else if (tr[i] == "ℸ") {
      newer.push("t")
    }
    else if (tr[i] == "⚍") {
      newer.push("u")
    }
    else if (tr[i] == "⍊") {
      newer.push("v")
    }
    else if (tr[i] == "∴") {
      newer.push("w")
    }
    else if (tr[i] == "/") {
      newer.push("x")
    }
    else if (tr[i] == "||") {
      newer.push("y")
    }
    else if (tr[i] == "⨅") {
      newer.push("z")
    }
    else{
      newer.push(tr[i])
    }
  }
  ctx.replyWithHTML(`Translated!\n\nOriginal: ${word}\nTranslate: <code>${newer.join('')}</code>\n\nTranslated by @EnchantTranslatorBot...`)
})

console.log("Enchant bot works awesome:)")

bot.launch()
