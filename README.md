
# Ansible Project: Automated Deployment of React Application on NGINX

## 📌 Project Overview

This project demonstrates how **Ansible** can be used to automate the deployment of a frontend web application on a remote server.

Using Ansible, we:
- Provision and configure **NGINX** on a remote EC2 instance
- Deploy a **React (Vite) static build**
- Automate configuration using **idempotent playbooks**
- Eliminate manual SSH-based server setup

The goal of this project is to showcase **Ansible configuration management and deployment automation** in a real-world scenario.

---

## 🛠️ Technologies Used

- **Ansible** (automation & configuration management)
- **NGINX** (web server)
- **React + Vite** (frontend application)
- **Ubuntu EC2** (managed node)
- **WSL Ubuntu** (Ansible control node)
- **SSH & Key-based authentication**

---

## ⚙️ Ansible Inventory

The inventory defines the remote EC2 instance managed by Ansible.

```ini
[web]
blog_server ansible_host=<EC2_PUBLIC_IP> \
ansible_user=ubuntu \
ansible_ssh_private_key_file=/root/.ssh/ansible-host-key.pem