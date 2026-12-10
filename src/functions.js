export const formatDate = (timeString) => {
  if (!timeString) {
    return ""
  }
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Europe/Moscow'
  }).format(new Date(timeString))
}

export const formatTime = (timeString) => {
  if (!timeString) {
    return ""
  }
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Moscow'
  }).format(new Date(dateString))
}