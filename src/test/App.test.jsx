import { act, cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

const product = (name) => screen.queryByRole('button', { name })
afterEach(cleanup)

it('searches, filters and keeps the view in the address', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByLabelText('Search products'), 'orange')
  expect(product('Orange')).toBeTruthy()
  expect(product('Cola')).toBeNull()
  await user.click(screen.getByRole('button', { name: /^Personal Care/ }))
  expect(screen.getByText('Nothing on this shelf')).toBeTruthy()
  expect(window.location.search).toBe('?q=orange&category=Personal+Care')
  await user.click(screen.getByRole('button', { name: 'Show all products' }))
  expect(product('Cola')).toBeTruthy()
  expect(window.location.search).toBe('')
})

it('opens a shared link and ignores wrong values', () => {
  window.history.replaceState(null, '', '/?category=Nonsense&product=cola')
  render(<App />)
  expect(screen.getByRole('heading', { name: 'Mejo Cola' })).toBeTruthy()
  expect(product('Beauty Soap')).toBeTruthy()
})

it('follows the Back button', async () => {
  render(<App />)
  await userEvent.click(product('Cola'))
  expect(window.location.search).toBe('?product=cola')
  act(() => {
    window.history.replaceState(null, '', '/')
    window.dispatchEvent(new PopStateEvent('popstate'))
  })
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('adds a product to the inquiry list and remembers it', async () => {
  const user = userEvent.setup()
  const first = render(<App />)
  await user.click(product('Cola'))
  await user.click(screen.getByRole('radio', { name: /1 litre/ }))
  const amount = screen.getByRole('textbox', { name: 'Number of cases' })
  await user.clear(amount)
  await user.type(amount, '12')
  expect(screen.getByText('72 bottles')).toBeTruthy()
  await user.click(screen.getByRole('button', { name: 'Add to inquiry list' }))
  expect(screen.getByText('Mejo Cola added to your inquiry list.')).toBeTruthy()

  first.unmount()
  render(<App />)
  await user.click(screen.getByRole('button', { name: /Inquiry list 1/ }))
  const dialog = within(screen.getByRole('dialog'))
  await user.type(dialog.getByLabelText('Your name'), 'Karim')
  const link = new URL(dialog.getByRole('link', { name: 'Write email' }).href)
  expect(link.searchParams.get('body')).toContain('Mejo Cola, 1 litre: 12 cases')
  expect(link.searchParams.get('body')).toContain('Name: Karim')
  await user.click(dialog.getByRole('button', { name: /^Remove Mejo Cola/ }))
  expect(dialog.getByText(/Your list is empty/)).toBeTruthy()
})
