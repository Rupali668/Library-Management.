package library.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import library.dto.CreateAccountRequest;
import library.entity.Account;
import library.repository.AccountRepository;

@Service
public class AccountService {

	@Autowired
	private AccountRepository accountRepository;

	// CREATE
	public Account createAccount(CreateAccountRequest request) {
		Account account = new Account(null, request.getUsername(), request.getPassword(), request.getRole(), null);
		return accountRepository.save(account);
	}

	// GET

	public Account getAccountById(Integer id) {
		return accountRepository.findById(id).orElse(null);
	}

	public Account getAccountByUsername(String username) {
		return accountRepository.findByUsername(username).orElse(null);
	}

	public List<Account> getAllAccounts() {
		return accountRepository.findAll();
	}
	public Account login(String username, String password) {
		Account account = getAccountByUsername(username);
		if (account == null) {
			return null;
		}
		return (account.getPassword().equals(password))? account: null;
	}

	// UPDATE
	// DELETE
}
