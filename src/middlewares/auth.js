export function checkAuth({ mustBeLoggedIn }) {
  return (req, res, next) => {
    const isLoggedIn = !!req.session.user

    if (mustBeLoggedIn && !isLoggedIn) {
      return res.redirect('/')
    }

    if (!mustBeLoggedIn && isLoggedIn) {
      return res.redirect('/productos')
    }

    next()
  }
}
