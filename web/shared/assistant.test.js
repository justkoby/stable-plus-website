import assert from 'node:assert/strict'
import { test } from 'node:test'
import { answerLocally } from './assistant.js'

const LIST = 'Pharmacy, Ultrasound, Laboratory'

function ask(text, context) {
  return answerLocally(text, context)
}

test('greetings, small talk, and symptoms are different replies', () => {
  const greeting = ask('Hello')
  const casual = ask('How are you?')
  const symptom = ask('I have a headache')
  assert.equal(greeting.intent, 'greeting')
  assert.equal(casual.intent, 'casual')
  assert.equal(symptom.intent, 'symptom')
  assert.notEqual(greeting.text, casual.text)
  assert.notEqual(casual.text, symptom.text)
  assert.notEqual(greeting.text, symptom.text)
  for (const reply of [greeting, casual, symptom]) {
    assert.equal(reply.text.includes(LIST), false)
  }
})

test('introductions, thanks, and goodbyes stay social', () => {
  assert.equal(ask('Who are you?').intent, 'greeting')
  assert.equal(ask('Thank you').intent, 'gratitude')
  assert.equal(ask('Goodbye').intent, 'farewell')
  assert.equal(ask('Thanks').text.includes(LIST), false)
})

test('a greeting that also asks for a service is not small talk', () => {
  const reply = ask('Hi, I need an ultrasound')
  assert.equal(reply.intent, 'ultrasound')
  assert.equal(reply.serviceId, 'ultrasound')
})

test('service discovery lists services once, and a repeat unknown does not', () => {
  const services = ask('What do you guys do?')
  assert.equal(services.intent, 'services')
  assert.equal(services.text.includes('Pharmacy'), true)
  const first = ask('asdf qwerty')
  const second = ask('still nonsense', { intent: 'unknown' })
  assert.equal(first.intent, 'unknown')
  assert.equal(second.intent, 'unknown')
  assert.equal(first.text.includes(LIST), false)
  assert.equal(second.text.includes(LIST), false)
  assert.notEqual(first.text, second.text)
})

test('location, hours, price, and appointment enquiries stay distinct', () => {
  assert.equal(ask('Where exactly are you located?').intent, 'location')
  assert.equal(ask('Are you open on Saturdays?').intent, 'hours')
  const price = ask('How much is it?')
  assert.equal(price.intent, 'price')
  assert.equal(/\b\d+\b/.test(price.text), false)
  const visit = ask('I want an appointment')
  assert.equal(visit.intent, 'appointment')
  assert.equal(visit.clarify, true)
  const booked = ask('Book an ultrasound')
  assert.equal(booked.intent, 'appointment')
  assert.equal(booked.serviceId, 'ultrasound')
})

test('follow-up questions keep the current service', () => {
  const first = ask('I need a thyroid scan')
  const context = { serviceId: first.serviceId, offeringId: first.offeringId, intent: first.intent }
  const fee = ask('How much is it?', context)
  assert.equal(fee.intent, 'follow-up')
  assert.equal(fee.serviceId, 'ultrasound')
  assert.equal(fee.offeringId, 'thyroid')
  assert.match(fee.text, /thyroid/i)
  assert.equal(/\b\d{2,}\b/.test(fee.text), false)
  const tomorrow = ask('Can I come tomorrow?', context)
  assert.equal(tomorrow.intent, 'follow-up')
  assert.equal(tomorrow.serviceId, 'ultrasound')
  assert.match(tomorrow.text, /not a confirmed/i)
})

test('symptoms get a human handoff and emergencies get urgent care', () => {
  const symptom = ask('My stomach hurts')
  assert.equal(symptom.intent, 'symptom')
  assert.match(symptom.text, /sorry/i)
  assert.equal(/you have|take this|mg\b|diagnos/i.test(symptom.text), false)
  assert.equal(symptom.actions.some((action) => action.kind === 'book'), true)
  const emergency = ask("I have chest pain and I can't breathe")
  assert.equal(emergency.intent, 'emergency')
  assert.match(emergency.text, /112/)
  assert.equal(emergency.actions.some((action) => action.href === 'tel:112'), true)
  assert.equal(emergency.actions.some((action) => action.kind === 'book'), false)
})

test('human assistance is separate from a named clinician request', () => {
  const human = ask('Can I speak to a real person?')
  assert.equal(human.intent, 'human')
  assert.equal(human.actions.some((action) => action.href?.startsWith('tel:')), true)
  const pharmacist = ask('Can I speak to a pharmacist?')
  assert.equal(pharmacist.intent, 'pharmacy')
  assert.equal(pharmacist.serviceId, 'pharmacy')
})

test('ambiguous requests ask which service, and known routes stay specific', () => {
  assert.equal(ask('thyroid').intent, 'clarify-thyroid')
  assert.equal(ask('kidney').intent, 'clarify-kidney')
  assert.equal(ask('I need a test').intent, 'clarify-test')
  const blood = ask('I need a blood test')
  assert.equal(blood.serviceId, 'laboratory')
  const kidneyTest = ask('How much is a kidney test?')
  assert.equal(kidneyTest.serviceId, 'laboratory')
  assert.equal(kidneyTest.offeringId, 'chemistry')
  assert.notEqual(kidneyTest.serviceId, 'kidney-centre')
  const thyroidScan = ask('I need a thyroid scan')
  assert.equal(thyroidScan.serviceId, 'ultrasound')
  assert.equal(thyroidScan.offeringId, 'thyroid')
  const advice = ask('What dosage should I take?')
  assert.equal(advice.intent, 'clinical')
  assert.notEqual(advice.intent, 'symptom')
})
