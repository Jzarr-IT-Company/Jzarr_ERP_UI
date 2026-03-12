import dayjs from 'dayjs'

import { clientService } from '../../clients/services/clientService'
import { initialContracts } from '../mockContracts'
import type { Contract, ContractFormValues } from '../types'

let contractsStore = structuredClone(initialContracts)

function delay(ms = 220) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function clone<T>(value: T): T {
  return structuredClone(value)
}

function makeContractCode(index: number) {
  return `CT-${String(2106 + index).padStart(4, '0')}`
}

function normalizeDeliverables(value: string) {
  return value
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)
}

export const contractService = {
  async listContracts() {
    await delay()
    return clone(contractsStore).sort((a, b) => a.code.localeCompare(b.code)).reverse()
  },

  async getContractById(contractId: string) {
    await delay()
    const contract = contractsStore.find((item) => item.id === contractId)

    if (!contract) {
      throw new Error('Contract not found')
    }

    return clone(contract)
  },

  async createContract(values: ContractFormValues) {
    await delay()

    const client = await clientService.getClientById(values.clientId)
    const nextId = String(Date.now())
    const newContract: Contract = {
      id: nextId,
      code: makeContractCode(contractsStore.length + 1),
      clientId: client.id,
      clientName: client.companyName,
      contractType: values.contractType,
      owner: values.owner,
      status: values.status,
      billingStatus: values.billingStatus,
      priority: values.priority,
      startDate: values.startDate,
      endDate: values.endDate,
      totalValue: values.totalValue,
      paidAmount: values.paidAmount,
      description: values.description,
      scopeSummary: values.scopeSummary,
      deliverables: normalizeDeliverables(values.deliverables),
      milestones: [
        {
          id: `ms-${nextId}`,
          title: 'Initial review',
          dueDate: values.startDate,
          status: 'Pending',
          owner: values.owner,
        },
      ],
      activities: [
        {
          id: `act-${nextId}`,
          title: 'Contract created',
          description: 'Frontend record created and ready for backend synchronization.',
          happenedAt: new Date().toISOString(),
          by: values.owner,
        },
      ],
    }

    contractsStore = [newContract, ...contractsStore]
    return clone(newContract)
  },

  async updateContract(contractId: string, values: ContractFormValues) {
    await delay()

    const contractIndex = contractsStore.findIndex((item) => item.id === contractId)

    if (contractIndex === -1) {
      throw new Error('Contract not found')
    }

    const client = await clientService.getClientById(values.clientId)
    const updatedContract: Contract = {
      ...contractsStore[contractIndex],
      clientId: client.id,
      clientName: client.companyName,
      contractType: values.contractType,
      owner: values.owner,
      status: values.status,
      billingStatus: values.billingStatus,
      priority: values.priority,
      startDate: values.startDate,
      endDate: values.endDate,
      totalValue: values.totalValue,
      paidAmount: values.paidAmount,
      description: values.description,
      scopeSummary: values.scopeSummary,
      deliverables: normalizeDeliverables(values.deliverables),
      activities: [
        {
          id: `act-update-${contractId}-${Date.now()}`,
          title: 'Contract updated',
          description: `Record updated on ${dayjs().format('DD MMM YYYY hh:mm A')}.`,
          happenedAt: new Date().toISOString(),
          by: values.owner,
        },
        ...contractsStore[contractIndex].activities,
      ],
    }

    contractsStore = contractsStore.map((item) =>
      item.id === contractId ? updatedContract : item,
    )
    return clone(updatedContract)
  },
}
