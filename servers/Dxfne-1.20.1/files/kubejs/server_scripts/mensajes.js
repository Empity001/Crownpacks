// Mensajes ambientales del mundo

let lastSunriseDay = -1
let lastNightDay = -1
let wasRaining = false
let weatherInitialized = false

// Welcome the player once per world
PlayerEvents.loggedIn(event => {
  const player = event.player
  const welcomeKey = 'recibio_bienvenida'

  if (player.persistentData.getBoolean(welcomeKey)) {
    return
  }

  player.persistentData.putBoolean(welcomeKey, true)

  // Small delay so the world finishes loading before displaying the message
  event.server.scheduleInTicks(40, () => {
    if (!player || !player.isAlive()) {
      return
    }

    player.tell(
      Text.of('')
        .append(Text.of('❀ ').color(0xFFD6A5))
        .append(Text.of(`¡Bienvenida, ${player.username}!`).color(0xF8C8DC))
        .append(Text.of(' ❀').color(0xA8D8EA))
    )

    player.tell(
      Text.of(
        'Este es un mundo tranquilo para jugar a tu ritmo. No hay una historia principal, pero en las aldeas y campamentos encontrarás encargos y misiones con recompensas.'
      ).color(0xE8DFF5)
    )

    player.tell(
      Text.of('El mundo es tuyo para explorar, construir y disfrutar ♡').color(0xCDEAC0)
    )
  })
})

// Sunrise, nightfall, and weather messages
ServerEvents.tick(event => {
  const server = event.server
  const level = server.overworld()

  if (!level) {
    return
  }

  const absoluteTime = level.dayTime()
  const time = absoluteTime % 24000
  const day = Math.floor(absoluteTime / 24000)
  const isRaining = level.isRaining()

  // Prevents a false "rain started" message when opening a world
  // that was already raining
  if (!weatherInitialized) {
    wasRaining = isRaining
    weatherInitialized = true
  }

  // Sunrise
  if (time === 0 && day !== lastSunriseDay) {
    lastSunriseDay = day

    server.tell(
      Text.of('')
        .append(Text.of('❀ ').color(0xFFD6A5))
        .append(Text.of('Un suave amanecer calienta la tierra').color(0xF8C8DC))
        .append(Text.of(' ❀').color(0xA8D8EA))
    )
  }

  // Nightfall
  if (time === 13000 && day !== lastNightDay) {
    lastNightDay = day

    server.tell(
      Text.of('')
        .append(Text.of('☾ ').color(0xA0C4FF))
        .append(Text.of('El mundo se calma al caer la noche').color(0xCDB4DB))
        .append(Text.of(' ☾').color(0xB8C0FF))
    )
  }

  // Rain started
  if (isRaining && !wasRaining) {
    wasRaining = true

    server.tell(
      Text.of('')
        .append(Text.of('☂ ').color(0x89CFF0))
        .append(Text.of('Empieza a caer una lluvia suave y todo se queda en calma').color(0xA0E7E5))
        .append(Text.of(' ☂').color(0xB4F8C8))
    )
  }

  // Rain stopped
  if (!isRaining && wasRaining) {
    wasRaining = false

    server.tell(
      Text.of('')
        .append(Text.of('༄ ').color(0xFFD6A5))
        .append(Text.of('La lluvia se va y deja el aire fresco y luminoso').color(0xF2F7B2))
        .append(Text.of(' ༄').color(0xCDEAC0))
    )
  }
})