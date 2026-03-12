import dayjs from 'dayjs'

import { initialClients } from '../mockClients'
import type { Client, ClientFormValues } from '../types'

let clientsStore = structuredClone(initialClients)

function delay(ms = 220) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function clone<T>(value: T): T {
  return structuredClone(value)
}

function makeClientCode(index: number) {
  return `CL-${String(1050 + index).padStart(4, '0')}`
}

export const clientService = {
  async listClients() {
    await delay()
    return clone(clientsStore).sort((a, b) => a.companyName.localeCompare(b.companyName))
  },

  async getClientById(clientId: string) {
    await delay()
    const client = clientsStore.find((item) => item.id === clientId)

    if (!client) {
      throw new Error('Client not found')
    }

    return clone(client)
  },

  async createClient(values: ClientFormValues) {
    await delay()

    const nextId = String(Date.now())
    const newClient: Client = {
      id: nextId,
      code: makeClientCode(clientsStore.length + 1),
      ...values,
      lastContact: new Date().toISOString(),
      totalContracts: 0,
      totalInvoices: 0,
      outstandingBalance: 0,
      documents: [
        {
          id: `doc-${nextId}`,
          name: 'Initial Profile',
          type: 'Profile',
          status: 'Draft',
          uploadedAt: new Date().toISOString(),
        },
      ],
      timeline: [
        {
          id: `tm-${nextId}`,
          title: 'Client created',
          description: 'Frontend record created and ready for backend synchronization.',
          happenedAt: new Date().toISOString(),
          by: values.owner,
        },
      ],
    }

    clientsStore = [newClient, ...clientsStore]
    return clone(newClient)
  },

  async updateClient(clientId: string, values: ClientFormValues) {
    await delay()

    const clientIndex = clientsStore.findIndex((item) => item.id === clientId)

    if (clientIndex === -1) {
      throw new Error('Client not found')
    }

    const updatedClient: Client = {
      ...clientsStore[clientIndex],
      ...values,
      timeline: [
        {
          id: `tm-update-${clientId}-${Date.now()}`,
          title: 'Client updated',
          description: `Record updated on ${dayjs().format('DD MMM YYYY hh:mm A')}.`,
          happenedAt: new Date().toISOString(),
          by: values.owner,
        },
        ...clientsStore[clientIndex].timeline,
      ],
    }

    clientsStore = clientsStore.map((item) => (item.id === clientId ? updatedClient : item))
    return clone(updatedClient)
  },
}
