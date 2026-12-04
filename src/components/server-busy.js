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
      <Message.Header>The server is busy right now</Message.Header>
      <p>
        {onRetry
          ? 'It is not responding at the moment. Please try again in a minute.'
          : 'It is not responding at the moment. This page will try again on its own, so there is no need to keep refreshing.'}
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
