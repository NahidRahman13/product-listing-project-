// jsdom has no showModal() and close() for <dialog>
HTMLDialogElement.prototype.showModal ??= function () { this.open = true }
HTMLDialogElement.prototype.close ??= function () { this.open = false }

beforeEach(() => {
  localStorage.clear()
  window.history.replaceState(null, '', '/')
})
