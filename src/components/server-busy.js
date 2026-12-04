import React from 'react'
import { Button, Container, Message } from 'semantic-ui-react'

/**
 * Shown instead of a page when the server is busy or unreachable, so that a
 * server failure is not mistaken for a logged-out user or a missing page.
 *
 * @param {function} onRetry - Optional; shows a "Try again" button that calls it
 */
const ServerBusy = ({ onRetry }) => (
  <Container style={{ paddingTop: '4em' }}>
    <Message warning>
      <Message.Header>Something went wrong</Message.Header>
      <p>
        {onRetry
          ? 'Please try again in a minute.'
          : 'This page will keep trying on its own, so there is no need to refresh.'}
      </p>
      {onRetry && (
        <Button basic onClick={onRetry}>
          Try again
        </Button>
      )}
    </Message>
  </Container>
)

export default ServerBusy
